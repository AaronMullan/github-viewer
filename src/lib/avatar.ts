// Avatars bypass Vercel image optimization (crawlers walking user pages spend
// the transformation quota), so ask GitHub for a sized image instead.
export const sizedAvatarUrl = (avatarUrl: string, displayPx: number): string => {
  try {
    const url = new URL(avatarUrl);
    // 2x the display size keeps avatars sharp on high-density screens.
    url.searchParams.set("s", String(displayPx * 2));
    return url.toString();
  } catch {
    return avatarUrl;
  }
};
