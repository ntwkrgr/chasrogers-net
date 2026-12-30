/** The App Store details an app page shows. */
export interface AppStoreInfo {
  price: string;
  icon: string;
}

/**
 * Looks up an app's current price and icon on the App Store.
 * The icon comes back as a data URI, so the page never loads it from Apple.
 * Returns null if anything fails or takes longer than 5 seconds.
 */
export async function getAppStoreInfo(id: string): Promise<AppStoreInfo | null> {
  try {
    const signal = AbortSignal.timeout(5000);
    const lookup = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=us`, { signal });
    const app = (await lookup.json()).results[0];

    // Requests a 360px copy: three times the 120px display size.
    const image = await fetch(app.artworkUrl512.replace("512x512", "360x360"), { signal });
    if (!image.ok) throw new Error(`icon returned ${image.status}`);
    const base64 = Buffer.from(await image.arrayBuffer()).toString("base64");

    return { price: app.formattedPrice, icon: `data:image/jpeg;base64,${base64}` };
  } catch (error) {
    console.warn(`App Store lookup failed for ${id}, using saved details:`, error);
    return null;
  }
}
