import { useEffect, useState } from 'react';
import { Share } from '@capacitor/share';
import { Preferences } from '@capacitor/preferences';
import { Device } from '@capacitor/device';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

export const useAndroidFeatures = () => {
  const [isAndroid, setIsAndroid] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState<any>(null);

  useEffect(() => {
    const checkPlatform = async () => {
      try {
        const info = await Device.getInfo();
        setDeviceInfo(info);
        setIsAndroid(info.platform === 'android');
      } catch (error) {
        console.log('Running in web mode');
      }
    };

    checkPlatform();
  }, []);

  // 네이티브 공유 기능
  const shareContent = async (title: string, text: string, url?: string) => {
    if (!isAndroid) {
      // 웹 환경에서는 기본 공유 API 사용
      if (navigator.share) {
        try {
          await navigator.share({ title, text, url });
        } catch (error) {
          console.log('Web share cancelled');
        }
      } else {
        // 공유 API가 없으면 클립보드 복사
        navigator.clipboard.writeText(`${title}\n${text}\n${url || ''}`);
        alert('클립보드에 복사되었습니다!');
      }
      return;
    }

    try {
      await Share.share({
        title,
        text,
        url,
        dialogTitle: '공유하기'
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  // 로컬 저장소 (Preferences API)
  const savePreference = async (key: string, value: string) => {
    try {
      await Preferences.set({ key, value });
    } catch (error) {
      localStorage.setItem(key, value);
    }
  };

  const getPreference = async (key: string): Promise<string | null> => {
    try {
      const result = await Preferences.get({ key });
      return result.value;
    } catch (error) {
      return localStorage.getItem(key);
    }
  };

  const removePreference = async (key: string) => {
    try {
      await Preferences.remove({ key });
    } catch (error) {
      localStorage.removeItem(key);
    }
  };

  // 햅틱 피드백
  const vibrate = async (type: 'light' | 'medium' | 'heavy' = 'light') => {
    if (!isAndroid) return;

    try {
      const styleMap = {
        light: ImpactStyle.Light,
        medium: ImpactStyle.Medium,
        heavy: ImpactStyle.Heavy
      };

      await Haptics.impact({ style: styleMap[type] });
    } catch (error) {
      console.log('Haptic feedback not available');
    }
  };

  // 앱 정보
  const getAppInfo = async () => {
    if (!deviceInfo) return null;

    return {
      platform: deviceInfo.platform,
      model: deviceInfo.model,
      operatingSystem: deviceInfo.operatingSystem,
      osVersion: deviceInfo.osVersion,
      manufacturer: deviceInfo.manufacturer,
      isVirtual: deviceInfo.isVirtual,
      webViewVersion: deviceInfo.webViewVersion
    };
  };

  return {
    isAndroid,
    deviceInfo,
    shareContent,
    savePreference,
    getPreference,
    removePreference,
    vibrate,
    getAppInfo
  };
};