import React from 'react';
import {PlateDef} from './plate';
import {SC1} from './scenes1';
import {SC2} from './scenes2';
import {W} from './lib';

const AI = 'AI-জেনারেটেড প্রতীকী ছবি · Figma · আসল ঘটনা বা ব্যক্তি নয়';
const R3D = '3D পুনর্নির্মাণ · প্রতীকী, কোনো নির্দিষ্ট জায়গা নয়';
const NA = 'আসল ফুটেজ · Nishaan Ahmed · CC BY 3.0 · Wikimedia Commons';
const rv = (f: string, credit: string, dim: number, rate: number, hits: number[] = [], pan: [number, number] = [-20, -6]): PlateDef => ({src: `vid/${f}.mp4`, video: true, credit, dim, rate, hits, pan, zoom: [1.02, 1.08]});
const PX = 'আসল ফুটেজ · Pexels (ফাইলনাম অনুযায়ী) · নির্মাতা ও লিংক যাচাই বাকি';
const PXLOC = 'আসল ফুটেজ · Pexels (ফাইলনাম অনুযায়ী) · নদী-বন্দর এলাকা, স্থান যাচাই হয়নি';
const WM = (what: string) => `আসল ছবি · ${what} · Wikimedia Commons (ফাইলনাম অনুযায়ী) · লাইসেন্স যাচাই বাকি`;
const rx = (f: string, credit: string, dim: number, rate: number, hits: number[] = [], from = 0): PlateDef => ({src: `real/vid/${f}.mp4`, video: true, credit, dim, rate, hits, from, pan: [-16, -4], zoom: [1.02, 1.07]});
const rp = (f: string, credit: string, dim: number, pan: [number, number], hits: number[] = []): PlateDef => ({src: `real/img/${f}.jpg`, credit, dim, pan, hits, zoom: [1.03, 1.11]});
const ai = (f: string, dim: number, pan: [number, number] = [-28, -8], zoom?: [number, number], hits: number[] = [], through?: string): PlateDef => ({src: `ai/${f}.jpg`, credit: AI, dim, pan, zoom, hits, through});

export const PLATES = new Map<React.FC, PlateDef>([
  [SC1.H3, ai('ai08_closed_shutters', 0.5, [30, 0], undefined, [W(4, 'শোরুম নেই'), W(5, 'কুরিয়ারের')])],
  [SC1.H7, ai('ai13_blank_ledger', 0.62, [0, -16], [1.02, 1.12], [W(16, 'হিসাব'), W(16, 'লেখা থাকে না')], 'হিসাব')],
  [SC1.S1b, ai('ai09_corner_shop', 0.5, [-24, -6], undefined, [W(22, 'জায়গা'), W(24, 'বড় পুঁজি')], 'দোকান')],
  [SC1.S2b, ai('ai01_home_seller', 0.55, [24, -10], undefined, [W(41, 'ফেসবুকে'), W(43, 'লাইভে')])],
  [SC1.S2c, ai('ai02_courier_lane', 0.55, [-28, -8], undefined, [W(46, 'কুরিয়ারে'), W(46, 'হাতে হাতে')])],
  [SC1.S2d, ai('ai10_cod_handover', 0.42, [20, 0], undefined, [W(47, 'প্রধান'), W(48, 'টাকা দিতে চান না')], 'ক্যাশ')],
  [SC1.S3b, {src: 'plates/Conveyor3D.mp4', video: true, locked: true, credit: R3D, dim: 0.75}],
  [SC1.S3c, rp('market_in_bangladesh', WM('বাংলাদেশের একটি বাজার'), 0.5, [-10, 24], [W(59, 'পাইকারি বাজার')])],
  [SC1.S3e, ai('ai04_sorting_hub', 0.5, [30, -8], undefined, [W(62, 'গুদাম'), W(62, 'ক্রেতার হাতে')])],
  [SC2.S5b, ai('ai05_imported_goods', 0.42, [0, -24], [1.02, 1.1], [W(89, 'দেশে তৈরি নয়'), W(90, 'ইলেকট্রনিকস')])],
  [SC2.S5d, rp('chittagong-port', WM('চট্টগ্রাম বন্দরের কনটেইনার ইয়ার্ড'), 0.5, [-30, 0], [W(94, 'কাস্টমস'), W(94, 'জাহাজভাড়া')])],
  [SC2.S6c, {...rp('nakshi_kantha_craftswoman', WM('নকশিকাঁথার কারিগর'), 0.5, [20, -10], [W(112, 'পাটের'), W(112, 'চামড়ার')]), through: 'হস্তশিল্প'}],
  [SC2.S6g, rx('15188949_2560_1440_25fps', PXLOC, 0.55, 1)],
  [SC2.S8c, ai('ai06_parcel_mismatch', 0.5, [-26, 0], undefined, [W(138, 'অন্য রঙ'), W(138, 'খারাপ মানের')])],
  [SC2.S8e, {src: 'plates/Tower3D.mp4', video: true, locked: true, credit: R3D, dim: 1.0}],
  [SC2.S9e, rp('working_conditions_of_garment_workers_in_bangladesh', WM('বাংলাদেশের পোশাক কারখানা'), 0.48, [26, -6], [W(168, 'কারখানা'), W(168, 'কর্মী')])],
  [SC1.H2, ai('ai14_no_signal', 0.5, [0, -10], [1.03, 1.14], [W(2, 'ইন্টারনেট'), W(2, 'বন্ধ ছিল')])],
  [SC1.H5, rx('17560171_3840_2160_60fps', PX, 0.46, 0.7, [W(7, 'কারখানায়'), W(8, 'ভিডিও'), W(9, 'বিজ্ঞাপন'), W(10, 'অর্ডার দিলেন'), W(11, 'পৌঁছে গেল')])],
  [SC1.H8, rv('drone_city_lake', NA, 0.5, 0.66, [W(18, 'কত বড়'), W(19, 'বদলাচ্ছে'), W(20, 'প্রস্তুত')])],
  [SC1.H4, rv('drone_city_top', NA, 0.48, 1, [W(6, 'কোথায় ঘুরছিল')])],
  [SC1.S1e, rv('drone_road_top', NA, 0.5, 1, [W(31, 'সারা পৃথিবীতেই')])],
  [SC1.S1c, ai('ai17_phone_browsing', 0.42, [-22, -8], undefined, [W(25, 'বদলে দিয়েছে'), W(26, 'ফেসবুকে'), W(27, 'ইউটিউবে')], 'ফেসবুক')],
  [SC1.S2e, ai('ai19_home_packing', 0.42, [20, -8], undefined, [W(50, 'সাড়ে'), W(51, 'ঘরে বসে')], 'মানুষ')],
  [SC1.S2f, ai('ai20_night_windows', 0.55, [0, -18], [1.03, 1.13], [W(52, 'নিবন্ধিত নয়'), W(53, 'কত পেজ'), W(54, 'আড়ালের')])],
  [SC1.S3d, ai('ai21_photo_shoot', 0.44, [-26, 0], undefined, [W(60, 'মান যাচাই'), W(60, 'ছবি তোলা'), W(60, 'বিজ্ঞাপন')])],
  [SC2.S4d, ai('ai22_card_terminal', 0.46, [22, -6], undefined, [W(79, 'ব্যাংকের হিসাবে'), W(80, 'কার্ড'), W(81, 'ক্যাশ অন')])],
  [SC2.S4e, rx('17648473_3840_2160_60fps', PX, 0.4, 0.66, [W(83, 'দূরের জেলার'), W(85, 'ছোট উৎপাদক'), W(86, 'নারী উদ্যোক্তা')])],
  [SC2.S5f, rp('cargo_ship-ctg', WM('চট্টগ্রামের পণ্যবাহী জাহাজ'), 0.5, [26, 0], [W(101, 'বিদেশি পণ্য'), W(102, 'দেশের বাইরে'), W(103, 'ডলার ঢোকে')])],
  [SC2.S6b, ai('ai18_air_cargo', 0.5, [-28, -6], undefined, [W(108, 'ইউরোপ'), W(109, 'অর্ডার দেন'), W(110, 'আন্তর্জাতিক')], 'বিদেশ')],
  [SC2.S6d, ai('ai24_export_qc', 0.48, [20, -8], undefined, [W(113, 'সুন্দর ছবি'), W(114, 'পণ্যের মান'), W(114, 'প্যাকেজিং')])],
  [SC2.S7b, rx('15665030_3840_2160_60fps', PX + ' · ঢাকা', 0.5, 0.8, [W(127, 'রাস্তা'), W(127, 'বিদ্যুৎ'), W(128, 'বন্দর'), W(129, 'একা')])],
  [SC2.S8d, ai('ai26_unclaimed_parcels', 0.55, [0, -14], [1.03, 1.14], [W(142, 'অর্ডার না'), W(143, 'বাতিল'), W(144, 'পার্সেল না নিলে')])],
  [SC2.S9b, rv('drone_river_boats', NA, 0.55, 0.85, [W(155, 'বাইরে'), W(156, 'সরবরাহকারীর'), W(157, 'প্রতিযোগিতাও')])],
  [SC2.S7d, rv('drone_tree_road', NA, 0.48, 0.48, [W(133, 'কুরিয়ার কোম্পানি'), W(134, 'বন্দর')])],
  [SC2.S9d, rv('drone_paddy', NA, 0.5, 0.95, [W(166, 'দেশে তৈরি'), W(166, 'কাজ পাচ্ছেন'), W(166, 'ডলার')])],
  [SC2.S9f, ai('ai28_courier_handoff', 0.34, [22, -8], undefined, [W(172, 'শুধু ক্রেতা'), W(172, 'জায়গা নেব'), W(173, 'আস্থা')])],
  [SC1.S3f, rx('18092455-hd_1920_1080_30fps', PX, 0.4, 1, [W(64, 'কারখানার শ্রমিক')])],
  [SC2.S5e, rp('container_yard_in_port_of_chittagong', WM('চট্টগ্রাম বন্দরের রেল-কনটেইনার ইয়ার্ড'), 0.34, [0, -20], [W(95, 'রপ্তানি'), W(96, 'আমদানি')])],
]);
