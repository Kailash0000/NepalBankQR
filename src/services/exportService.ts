import React from 'react';
import {PermissionsAndroid, Platform, View} from 'react-native';
import {captureRef} from 'react-native-view-shot';
import Share from 'react-native-share';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';

const png = (view: React.ComponentRef<typeof View>, square: boolean) => captureRef(view, {
  format: 'png', result: 'tmpfile', ...(square ? {width: 1200, height: 1200} : {}),
});
export async function sharePng(view: React.ComponentRef<typeof View>, square: boolean) {
  await Share.open({url: await png(view, square), type: 'image/png', failOnCancel: false});
}
export async function savePng(view: React.ComponentRef<typeof View>, square: boolean) {
  if (Platform.OS === 'android' && Number(Platform.Version) <= 28) {
    const r = await PermissionsAndroid.request('android.permission.WRITE_EXTERNAL_STORAGE');
    if (r !== 'granted') { throw new Error('Storage permission was not granted.'); }
  }
  await CameraRoll.saveAsset(await png(view, square), {type: 'photo'});
}


