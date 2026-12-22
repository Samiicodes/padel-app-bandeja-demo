import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Divider } from '@/components/divider';
import { Icon } from '@/components/icons';
import { LiveDot } from '@/components/live-dot';
import { colors, fonts, radius } from '@/constants/theme';
import { YOU, type Match } from '@/data/matches';
import { minutesAgoLabel } from '@/lib/format';

// Widths of the score columns, shared by the heading row and the team rows so they line up
const SET_WIDTH = 34;
const POINTS_WIDTH = 64;

// One match: who played, the score, and where. The match being played now has a pulsing LIVE tag.
// Pass `scoreArea` to show something else where the score goes, such as boxes to type it into.
export function MatchCard({ match: m, scoreArea }: { match: Match; scoreArea?: ReactNode }) {
  const timeText =
    m.status === 'live' ? `${m.minutes} min played` : `Finished ${minutesAgoLabel(m.minutes)}`;

  return (
    <View
      style={{
        flex: 1,
        gap: 14,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: m.status === 'live' ? 'rgba(255, 82, 82, 0.5)' : colors.border,
        borderRadius: radius.card,
        padding: 18,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <StatusTag match={m} />
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {timeText}
        </AppText>
      </View>

      <View style={{ gap: 2 }}>
        <AppText variant="title" style={{ fontSize: 24, lineHeight: 26 }}>
          {m.tournament}
        </AppText>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {m.round} · {m.format}
        </AppText>
      </View>

      {scoreArea ?? (
        <View style={{ gap: 10 }}>
          <ScoreHeading match={m} />
          <TeamRow match={m} side={0} />
          <TeamRow match={m} side={1} />
        </View>
      )}

      <Divider />
      <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
        {m.court} · {m.venue}, {m.city}
      </AppText>
    </View>
  );
}

function StatusTag({ match: m }: { match: Match }) {
  if (m.status === 'live') {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          paddingVertical: 5,
          paddingHorizontal: 12,
          borderRadius: radius.pill,
          backgroundColor: 'rgba(255, 82, 82, 0.14)',
        }}>
        <LiveDot />
        <AppText variant="label" style={{ color: colors.live, letterSpacing: 1.6 }}>
          Live
        </AppText>
      </View>
    );
  }

  // A finished match of the player's own says whether they won or lost it
  const won = m.mine !== undefined ? m.winner === m.mine : undefined;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: radius.pill,
        backgroundColor: won ? colors.lime : 'transparent',
        borderWidth: won ? 0 : 1,
        borderColor: colors.border,
      }}>
      {won === undefined ? <Icon name="check" size={14} color={colors.textMuted} /> : null}
      <AppText variant="label" style={{ color: won ? colors.onLime : colors.text }}>
        {won === undefined ? 'Finished' : won ? 'Won' : 'Lost'}
      </AppText>
    </View>
  );
}

// Small column titles above the scores: "SET 1  SET 2  SET 3", or "FIRST TO 24" for an Americano
function ScoreHeading({ match: m }: { match: Match }) {
  if (m.sets) {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        {m.sets.map((_, index) => (
          <View key={index} style={{ width: SET_WIDTH, alignItems: 'center' }}>
            <AppText variant="label" style={{ fontSize: 11, letterSpacing: 1 }}>
              Set {index + 1}
            </AppText>
          </View>
        ))}
      </View>
    );
  }

  if (m.points) {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <AppText variant="label" style={{ fontSize: 11, letterSpacing: 1 }}>
          First to {m.pointsTarget}
        </AppText>
      </View>
    );
  }

  return null;
}

// One team's line: the two players' names and that team's score
function TeamRow({ match: m, side }: { match: Match; side: 0 | 1 }) {
  const other = side === 0 ? 1 : 0;
  const finished = m.status === 'finished';
  const won = finished && m.winner === side;
  const lost = finished && m.winner !== side;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      {/* A lime bar marks the winners */}
      <View
        style={{
          width: 4,
          alignSelf: 'stretch',
          borderRadius: 2,
          backgroundColor: won ? colors.lime : 'transparent',
        }}
      />

      <View style={{ flex: 1, gap: 1 }}>
        {m.teams[side].map((name) => (
          <AppText
            key={name}
            variant="body"
            style={{
              fontSize: 17,
              lineHeight: 22,
              color: lost ? colors.textMuted : name === YOU ? colors.lime : colors.text,
            }}>
            {name}
          </AppText>
        ))}
      </View>

      {m.sets ? (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {m.sets.map((set, index) => (
            <View key={index} style={{ width: SET_WIDTH, alignItems: 'center' }}>
              <AppText
                variant="title"
                style={{
                  fontSize: 26,
                  lineHeight: 30,
                  color: set[side] > set[other] ? colors.text : colors.textMuted,
                }}>
                {set[side]}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      {m.points ? (
        <View style={{ width: POINTS_WIDTH, alignItems: 'flex-end' }}>
          <AppText
            style={{
              fontFamily: fonts.displayItalic,
              fontSize: 40,
              lineHeight: 40,
              color:
                m.points[side] > m.points[other] && !lost
                  ? colors.lime
                  : lost
                    ? colors.textMuted
                    : colors.text,
            }}>
            {m.points[side]}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}
