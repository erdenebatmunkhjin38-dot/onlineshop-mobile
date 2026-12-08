import { Platform } from 'react-native';
 
/**
 * Backend-ийн хаяг (origin).
 * - Android emulator дотор `localhost` нь emulator өөрөө. Компьютер руу `10.0.2.2`-оор хандана.
 * - iOS simulator компьютерийн сүлжээг хуваалцдаг тул `localhost` ажиллана.
 * - Жинхэнэ Android утас (USB): `adb reverse tcp:8080 tcp:8080` гэж ажиллуулбал `localhost` ажиллана,
 *   эсвэл доорх утгыг компьютерийн IP-аар (жишээ нь http://192.168.1.5:8080) солино.
 */
export const API_ORIGIN = Platform.select({
  android: 'http://10.0.2.2:8080',
  default: 'http://localhost:8080',
});
 
export const API_BASE_URL = `${API_ORIGIN}/api/v1`;
 
/** Хүсэлт хариугүй удвал таслах хугацаа (мс) */
export const REQUEST_TIMEOUT_MS = 15_000;
