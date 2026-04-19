let isLoaded = false;

export async function loadGoogleMaps() {
  if (isLoaded) return;

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
  script.async = true;

  document.body.appendChild(script);

  await new Promise((resolve) => {
    script.onload = resolve;
  });

  isLoaded = true;
}
