import { colors } from '@/constants/theme';

// Google Maps links. None of them needs an account or an API key.
//
// The embed link is Google's simple "show this spot on a map" address. It is fine for a demo.
// For the real launch, get an official Google Maps key and switch to the Maps Embed API.

export const mapEmbedUrl = (latitude: number, longitude: number) =>
  `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

// Google refuses to show its embedded map when it is opened on its own: it must sit inside a "frame"
// on a page. A web browser page already does this (see venue-map.web.tsx). On iPhone and Android we
// show a tiny page whose only content is the map frame.
export const mapEmbedHtml = (latitude: number, longitude: number) =>
  `<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0">` +
  `<style>html,body{margin:0;height:100%;background:${colors.surfaceHigh}}iframe{border:0;width:100%;height:100%}</style>` +
  `</head><body><iframe src="${mapEmbedUrl(latitude, longitude)}" allowfullscreen ` +
  `referrerpolicy="no-referrer-when-downgrade"></iframe></body></html>`;

// Opens the full Google Maps app or website, where people can get directions
export const mapOpenUrl = (latitude: number, longitude: number) =>
  `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
