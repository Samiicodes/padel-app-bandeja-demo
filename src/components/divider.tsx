import { View } from 'react-native';

import { colors } from '@/constants/theme';

// A thin line between items in a list.
export function Divider() {
  return <View style={{ height: 1, backgroundColor: colors.border }} />;
}
