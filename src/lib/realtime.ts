export function syncUpdate(type: string, data: any) {
  console.log(`📡 [REAL-TIME SYNC]: ${type.toUpperCase()}`, data);
  // In a real app, this would push to Firebase/WebSockets
}
