import React, { useMemo, useState } from "react";
import "./Shoes.css";
// IMPORT the hero image from your src tree so the bundler resolves it correctly.
// Adjust the path if your image is in a different folder under src.
import ShoesHero from "../assets/images/dashboard/electronics2.png";

/* Helper: build a friendly name from the Cloudinary filename */
function friendlyNameFromUrl(url) {
  try {
    const parts = url.split("/");
    let name = parts[parts.length - 1] || url;
    name = name.replace(/\.[a-zA-Z0-9]+$/, "");
    name = name.replace(/(_\d+){1,3}$/, "");
    name = name.replace(/[_]+/g, " ").replace(/\s{2,}/g, " ").trim();
    if (name.length > 60) return name.slice(0, 57) + "...";
    return decodeURIComponent(name);
  } catch {
    return url;
  }
}

/* All Cloudinary product URLs provided by the user (replaced as requested) */
const productUrls = [
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524787/products/mini_laptop_pc_personal_computer_15_6_Inch_Intel_quad-core_p_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_mini_laptop_pc_personal_computer_15_6_Inch_Intel_quad-core_p_ekj2kk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524698/products/original_Used_mobile_phone_cheap_unlock_cellphone_for_redmi_original_Used_mobile_phone_cheap_unlock_cellphone_for_redmi_203_5_tn3an9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524345/products/Hqslp_Electronic_Intelligent_Sterilization_And_Disinfection_Hqslp_Electronic_Intelligent_Sterilization_And_Disinfection_591_5_oqplyy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524340/products/IDEAL_factory_direct_selling_10_m_camera_crane_camera_jib_ID_IDEAL_factory_direct_selling_10_m_camera_crane_camera_jib_1705_alhaky.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524319/products/IPASON_New_Laptop_P1_Pro_I3_I5_I7_Processor_Intel_I3_1115G4_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_IPASON_New_Laptop_P1_Pro_I3_I5_I7_Processor_Intel_I3_1115G4_qbu3ai.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524134/products/Marshall_Woburn_II_Caixa_De_Som_Blue-tooth_Speaker_Wireless_Marshall_Woburn_II_Caixa_De_Som_Blue-tooth_Speaker_Wireless_471_9_t8qbab.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524106/products/4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_154_bscewc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524100/products/4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_162_ojmq0j.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524099/products/4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup_kcvcr4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524098/products/4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_174_9_xiyk6q.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524097/products/4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_356_4_sudpzi.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524086/products/6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua_ybzbgl.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524080/products/13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer_tauwpz.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524068/products/15_inch_industrial_computing_workstation_Portable_Computer_T_15_inch_industrial_computing_workstation_Portable_Computer_T_1045_w3pp6u.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524044/products/100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer_wrvttq.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524032/products/512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_694_66_qsserm.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524018/products/2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste_q0fyzy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524010/products/2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc_wnohr4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523795/products/4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_174_9_lbvjgj.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523794/products/4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup_nggoh1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523793/products/4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_154_togawt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523790/products/4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_356_4_v35ifc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523787/products/4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_162_gvmfav.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523785/products/6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua_txqv3u.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523752/products/13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer_hcosyi.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523751/products/15_inch_industrial_computing_workstation_Portable_Computer_T_15_inch_industrial_computing_workstation_Portable_Computer_T_1045_iqy7yk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523725/products/100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer_vhcdvf.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523714/products/512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_694_66_irxix3.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523701/products/2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste_ujqpwd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523679/products/2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc_mds1k2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523643/products/2022_NEW_S135_MAX_Drone_GPS_8K_Professional_Dual_HD_Camera_3_2022_NEW_S135_MAX_Drone_GPS_8K_Professional_Dual_HD_Camera_3_135_3_j7v5mq.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523635/products/2022_New_Xiaomi_RedmiBook_Laptop_Pro_14_Inch_AMD_R5_6600HR7_2022_New_Xiaomi_RedmiBook_Laptop_Pro_14_Inch_AMD_R5_6600HR7_625_57_ddorbt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523631/products/2022_New_Xiaomi_RedmiBook_Pro_15_2022_Laptop_12th_Intel_i7_1_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2022_New_Xiaomi_RedmiBook_Pro_15_2022_Laptop_12th_Intel_i7_1_v8di7s.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523629/products/2022_Smartphone_S22_Ultra_Full_Screen_16_512GB_Android_Mobil_2022_Smartphone_S22_Ultra_Full_Screen_16_512GB_Android_Mobil_209_wjglqq.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523497/products/Salable_AE3_MAX_Drohne_GPS_4K_Camera_3-Axis_Gimbal_Anti-shak_Salable_AE3_MAX_Drohne_GPS_4K_Camera_3-Axis_Gimbal_Anti-shak_161_76_appxl1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523489/products/SG906_MAX1_Professional_4K_Camera_Drone_GPS_with_3_Axis_Gimb_SG906_MAX1_Professional_4K_Camera_Drone_GPS_with_3_Axis_Gimb_203_5_ezysnh.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523488/products/SG906_MAX2_BEST_3E_Camera_Drone_4K_Professional_GPS_4KM_EIS_SG906_MAX2_BEST_3E_Camera_Drone_4K_Professional_GPS_4KM_EIS_217_8_ojssvr.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523472/products/Smart_Mobile_Phone_Global_ROM_4GB_of_RAM_64GB_of_ROM_MTK_Hel_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Smart_Mobile_Phone_Global_ROM_4GB_of_RAM_64GB_of_ROM_MTK_Hel_uictss.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523413/products/TGW_lpr_camera_license_plate_recognition_with_hardware_LED_d_TGW_lpr_camera_license_plate_recognition_with_hardware_LED_d_385_qq6ubr.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519777/products/Wall_Mount_43_WIFI_RJ45_Quad_Core_4G_LTE_Tablet_43_inch_RAM_Wall_Mount_43_WIFI_RJ45_Quad_Core_4G_LTE_Tablet_43_inch_RAM_708_4_uuhhcj.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519743/products/Wholesale_Global_Version_Oukitel_WP17_Smartphone_8GB_128GB_6_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Wholesale_Global_Version_Oukitel_WP17_Smartphone_8GB_128GB_6_e09vhb.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519718/products/Wholesale_Phone_128gb_7_8_Plus_X_Xr_Xs_11_12_13_14_Pro_Max_F_Wholesale_Phone_128gb_7_8_Plus_X_Xr_Xs_11_12_13_14_Pro_Max_F_142_8_vouib3.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519711/products/Wholesales_14_15_6_inch_i7_Laptop_With_Core_I3I5I7_wholesale_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Wholesales_14_15_6_inch_i7_Laptop_With_Core_I3I5I7_wholesale_wvhfgw.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519707/products/Wifi_FPV_4K_HD_Camera_Two-Axis_Anti-Shake_Gimbal_Brushless_Q_Wifi_FPV_4K_HD_Camera_Two-Axis_Anti-Shake_Gimbal_Brushless_Q_166_8_r2xoh3.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519668/products/World_Premiere_Oukitel_WP19_Rugged_Smartphone_21000mAh_8G_2_World_Premiere_Oukitel_WP19_Rugged_Smartphone_21000mAh_8G_2_316_8_f1ikhy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519661/products/Xiaomi_Mijia_Smart_Door_Lock_Pro_1080P_Camera_Fingerprint_Pa_Xiaomi_Mijia_Smart_Door_Lock_Pro_1080P_Camera_Fingerprint_Pa_284_88_mozpar.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519615/products/100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_100_original_7_3_inch_Screen_Android_phone_16GB_512GB_camer.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519598/products/13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_13_3_inch_Touch_Screen_WIN_10_Laptop_360_Degree_Rotary_Celer.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519591/products/15_inch_industrial_computing_workstation_Portable_Computer_T_15_inch_industrial_computing_workstation_Portable_Computer_T_1045.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519577/products/2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_4k_HD_Mechanical_3-Axis_Gimbal_Camera_5G_Wifi_GPS_Syste.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519561/products/2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2021_Newest_Note30_12GB_512GB_Smartphone_6_9_Inch_AMOLED_Sc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519538/products/2022_NEW_S135_MAX_Drone_GPS_8K_Professional_Dual_HD_Camera_3_2022_NEW_S135_MAX_Drone_GPS_8K_Professional_Dual_HD_Camera_3_135_3.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519528/products/2022_New_Xiaomi_RedmiBook_Pro_15_2022_Laptop_12th_Intel_i7_1_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2022_New_Xiaomi_RedmiBook_Pro_15_2022_Laptop_12th_Intel_i7_1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519526/products/2022_New_Xiaomi_RedmiBook_Laptop_Pro_14_Inch_AMD_R5_6600HR7_2022_New_Xiaomi_RedmiBook_Laptop_Pro_14_Inch_AMD_R5_6600HR7_625_57.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519521/products/2022_Smartphone_S22_Ultra_Full_Screen_16_512GB_Android_Mobil_2022_Smartphone_S22_Ultra_Full_Screen_16_512GB_Android_Mobil_209.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519461/products/4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_4G_Sim_Card_Solar_Camera_Dual_Lens_PTZ_10X_Zoom_CCTV_Outdoor_174_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519456/products/4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_4K_Camcorder_Video_Camera_for_YouTube_HD_1080P_18X_Zoom_wit_162.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519455/products/4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_4Channel_19_LCD_Wifi_Surveillance_Cameras_Security_Monitor_154.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519454/products/4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_4k_HD_mechanical_3-Axis_gimbal_camera_5G_wifi_gps_system_sup.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519451/products/4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_4k_hd_poe_cctv_camera_8mp_audio_security_camera_system_cctv_356_4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519449/products/512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_512G_Best_Sale_Unlocked_Laptop_For_HP_Probook_430G1_Second_H_694_66.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519438/products/6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_6_26_3G_4G_Quad_Core_Smartphone_Android_11_Cell_phones_Dua.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519415/products/ALLEGION_MILRE_Smart_Card_Digital_Code_Electronic_Door_Lock_ALLEGION_MILRE_Smart_Card_Digital_Code_Electronic_Door_Lock_257_73.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519351/products/BIOBASE_China_manual_tablet_hardness_tester_pharmacy_drug_me_BIOBASE_China_manual_tablet_hardness_tester_pharmacy_drug_me_234_82.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519338/products/Benton_cheap_gaming_mini_book_notebook_tablet_pc_laptop_15_6_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Benton_cheap_gaming_mini_book_notebook_tablet_pc_laptop_15_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519162/products/Drones_F11_PRO_Professional_4K_HD_Camera_Gimbal_Drone_Brushl_Drones_F11_PRO_Professional_4K_HD_Camera_Gimbal_Drone_Brushl_148_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519160/products/Drop_Shipping_Insta360_GO_2_Mini_Action_Camera_for_IPhone_an_Drop_Shipping_Insta360_GO_2_Mini_Action_Camera_for_IPhone_an_316_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519138/products/Electronic_Adult_Wheelchair_Disability_Electric_Wheelchair_R_Electronic_Adult_Wheelchair_Disability_Electric_Wheelchair_R_364.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519131/products/F7_Pro_Drone_4K_With_Camera_3_Axis_Gimbal_Aerial_Photography_F7_Pro_Drone_4K_With_Camera_3_Axis_Gimbal_Aerial_Photography_171_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519102/products/Factory_direct_sale_mirrorless_camera_digital_anti-shake_4k_Factory_direct_sale_mirrorless_camera_digital_anti-shake_4k_1232.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519036/products/Free_delivery_online_shopping_i13_phone13_Pro_max_smartphone_Free_delivery_online_shopping_i13_phone13_Pro_max_smartphone_316_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519027/products/Gaming_Laptop_With_9TH_GEN_Intel_CORE_I9-9900K_NVIDIA_GEFORC_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Gaming_Laptop_With_9TH_GEN_Intel_CORE_I9-9900K_NVIDIA_GEFORC.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519003/products/Grandtime_2022_Tech_AI_4G_Camera_Wireless_Security_Mini_Came_Grandtime_2022_Tech_AI_4G_Camera_Wireless_Security_Mini_Came_504.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519001/products/Grandtime_2022_Tech_AI_4G_Camera_Wireless_Security_Mini_Came_Grandtime_2022_Tech_AI_4G_Camera_Wireless_Security_Mini_Came_585.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518997/products/Grandtime_2021_Bestselling_Wireless_2G3G4G_Dual_mic_Video_Re_Grandtime_2021_Bestselling_Wireless_2G3G4G_Dual_mic_Video_Re_1034.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518995/products/HD_IR_car_thermal_infrared_wireless_mini_camera_module_HD_IR_HD_IR_car_thermal_infrared_wireless_mini_camera_module_2200.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518988/products/HD_WIFI_4K_Video_Camera_48MP_Camcorder_30X_Digital_Zoom_for_HD_WIFI_4K_Video_Camera_48MP_Camcorder_30X_Digital_Zoom_for_184_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518982/products/HOT_Digital_Camera_with_3_Inch_Flip_Up_LCD_White_HOT_Digital_HOT_Digital_Camera_with_3_Inch_Flip_Up_LCD_White_650.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518916/products/High_quality_used_slide_mobile_phone_for_D80_phone_mobile_wi_High_quality_used_slide_mobile_phone_for_D80_phone_mobile_wi_145_42.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518880/products/Hqslp_Electronic_Intelligent_Sterilization_And_Disinfection_Hqslp_Electronic_Intelligent_Sterilization_And_Disinfection_591_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518877/products/Hote_Sale_Global_version_Smartphone_High_quality_S22_mobile_Hote_Sale_Global_version_Smartphone_High_quality_S22_mobile_198.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518874/products/IDEAL_factory_direct_selling_10_m_camera_crane_camera_jib_ID_IDEAL_factory_direct_selling_10_m_camera_crane_camera_jib_1705.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518868/products/IPASON_New_Laptop_P1_Pro_I3_I5_I7_Processor_Intel_I3_1115G4_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_IPASON_New_Laptop_P1_Pro_I3_I5_I7_Processor_Intel_I3_1115G4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518819/products/KF101_Drone_GPS_4K_Professional_8K_HD_EIS_Camera_Anti-Shake_KF101_Drone_GPS_4K_Professional_8K_HD_EIS_Camera_Anti-Shake_153_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518796/products/Laparoscopic_Trainer_Without_Camera_For_Ipad_Iphone_Smart_Ph_Laparoscopic_Trainer_Without_Camera_For_Ipad_Iphone_Smart_Ph_368_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518739/products/MAX_4G_GPS_WIFI_2_88_Inch_Touch_Screen_Dual_Camera_Gaming_Si_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_MAX_4G_GPS_WIFI_2_88_Inch_Touch_Screen_Dual_Camera_Gaming_Si.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518738/products/MEEGOPAD_Win7810_Cheap_Laptop_Computer_Core_i7_13_3inch_Inte_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_MEEGOPAD_Win7810_Cheap_Laptop_Computer_Core_i7_13_3inch_Inte.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518711/products/Manufacturers_provide_portable_digital_camera_with_video_fun_Manufacturers_provide_portable_digital_camera_with_video_fun_1220_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518710/products/Marshall_Woburn_II_Caixa_De_Som_Blue-tooth_Speaker_Wireless_Marshall_Woburn_II_Caixa_De_Som_Blue-tooth_Speaker_Wireless_471_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518676/products/Mini_SE_With_3-Axis_Gimbal_2_7K_Camera_4k_HD_Video_Transmiss_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Mini_SE_With_3-Axis_Gimbal_2_7K_Camera_4k_HD_Video_Transmiss.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518546/products/New_Style_13MP_Camera_10_Inch_Tablet_Large_Screen_Fixed_Tele_New_Style_13MP_Camera_10_Inch_Tablet_Large_Screen_Fixed_Tele_299_2.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518544/products/New_Slim_15_6_Inch_cheap_Laptop_Slim_laptop_for_student_gami_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_New_Slim_15_6_Inch_cheap_Laptop_Slim_laptop_for_student_gami.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518531/products/New_arrival_trendy_bios_book_laptop_notebook_computer_waterp_New_arrival_trendy_bios_book_laptop_notebook_computer_waterp_242.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518520/products/Newly_bid_magic_Camera_Design_Pocket_Cinema_Camera_6K_Pro_Newly_bid_magic_Camera_Design_Pocket_Cinema_Camera_6K_Pro_1300.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518490/products/Official_UMIDIGI_BISON_GT2_Pro_5G_Smartphone_8GB_256GB_AI_ce_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Official_UMIDIGI_BISON_GT2_Pro_5G_Smartphone_8GB_256GB_AI_ce.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518458/products/Original_SOYES_XS12_Mini_Smartphone_2GB_32GB_Android_Mobile_Original_SOYES_XS12_Mini_Smartphone_2GB_32GB_Android_Mobile_199_1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518455/products/Original_Smartphone_S22_Ultra_7_3_inch_Full_Screen_16_512GB_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Original_Smartphone_S22_Ultra_7_3_inch_Full_Screen_16_512GB.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518440/products/Parking_Lots_System_AnprAlpr_Camera_Radar_Measure_Motor_Vehi_Parking_Lots_System_AnprAlpr_Camera_Radar_Measure_Motor_Vehi_480.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518434/products/Phone_13_pro_max_6_7_inch_Original_Full_Screen_WIFI_BT_FM_GP_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Phone_13_pro_max_6_7_inch_Original_Full_Screen_WIFI_BT_FM_GP.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518357/products/SG906_MAX2_BEST_3E_Camera_Drone_4K_Professional_GPS_4KM_EIS_SG906_MAX2_BEST_3E_Camera_Drone_4K_Professional_GPS_4KM_EIS_217_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518355/products/SG906_MAX1_Professional_4K_Camera_Drone_GPS_with_3_Axis_Gimb_SG906_MAX1_Professional_4K_Camera_Drone_GPS_with_3_Axis_Gimb_203_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518345/products/Salable_AE3_MAX_Drohne_GPS_4K_Camera_3-Axis_Gimbal_Anti-shak_Salable_AE3_MAX_Drohne_GPS_4K_Camera_3-Axis_Gimbal_Anti-shak_161_76.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518336/products/Smart_Mobile_Phone_Global_ROM_4GB_of_RAM_64GB_of_ROM_MTK_Hel_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Smart_Mobile_Phone_Global_ROM_4GB_of_RAM_64GB_of_ROM_MTK_Hel.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518287/products/TGW_lpr_camera_license_plate_recognition_with_hardware_LED_d_TGW_lpr_camera_license_plate_recognition_with_hardware_LED_d_385.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518219/products/Wall_Mount_43_WIFI_RJ45_Quad_Core_4G_LTE_Tablet_43_inch_RAM_Wall_Mount_43_WIFI_RJ45_Quad_Core_4G_LTE_Tablet_43_inch_RAM_708_4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524758/products/new_factory_sale16gb_512gb_mobile_phones_4g_5g_oppo_reno_7_p_new_factory_sale16gb_512gb_mobile_phones_4g_5g_oppo_reno_7_p_213_4_payunr.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524408/products/High_quality_S22_Ultra_true_4G_Android_11_true_perforation_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_High_quality_S22_Ultra_true_4G_Android_11_true_perforation_gqgt2y.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524323/products/Insta360_ONE_RS_Sports_Action_Camera_Waterproof_4K_60fps_Cam_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Insta360_ONE_RS_Sports_Action_Camera_Waterproof_4K_60fps_Cam_ikm8qd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524322/products/Insta360_Shadow_Stone_One_R_4k_Edition_Anti-shake_Intelligen_Insta360_Shadow_Stone_One_R_4k_Edition_Anti-shake_Intelligen_504_9_aob2xy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523829/products/Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0_i2k28l.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523550/products/Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0_c4qb1h.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519714/products/Wholesale_Xiaomi_Mi_11_Ultra_5G_8_256GB_Original_Snapdragon_Wholesale_Xiaomi_Mi_11_Ultra_5G_8_256GB_Original_Snapdragon_548_9_j8nuah.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519662/products/Xiaomi_Mi_11_5G_Mobile_Phones_128GB_256GB_NFC_Cellphone_6_81_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Xiaomi_Mi_11_5G_Mobile_Phones_128GB_256GB_NFC_Cellphone_6_81_rqpkfv.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519458/products/4600Lumens_blue_tooth_Android_wifi_smart_projector_beamer_fo_4600Lumens_blue_tooth_Android_wifi_smart_projector_beamer_fo_369_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519195/products/DQ_85_Inch_4k_smart_tv_led_flat_TV_4K_android_smart_tcl_lg_s_DQ_85_Inch_4k_smart_tv_led_flat_TV_4K_android_smart_tcl_lg_s_781.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519187/products/Dakang_2MP_license_plate_security_ip_camera_recog_car_plate_Dakang_2MP_license_plate_security_ip_camera_recog_car_plate_145_2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519186/products/DSPPA_Smart_home_background_music_speaker_system_App_control_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_DSPPA_Smart_home_background_music_speaker_system_App_control.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519106/products/Factory_Stock_S5_Smart_Android_Projector_MINI_DLP_3D_4K_5G_W_Factory_Stock_S5_Smart_Android_Projector_MINI_DLP_3D_4K_5G_W_438.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518931/products/High_quality_S22_Ultra_true_4G_Android_11_true_perforation_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_High_quality_S22_Ultra_true_4G_Android_11_true_perforation.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518857/products/Insta360_ONE_RS_Sports_Action_Camera_Waterproof_4K_60fps_Cam_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Insta360_ONE_RS_Sports_Action_Camera_Waterproof_4K_60fps_Cam.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518856/products/Insta360_Shadow_Stone_One_R_4k_Edition_Anti-shake_Intelligen_Insta360_Shadow_Stone_One_R_4k_Edition_Anti-shake_Intelligen_504_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518519/products/Newest_Popular_Home_Multipurpose_Modern_Wireless_Charging_Sm_Newest_Popular_Home_Multipurpose_Modern_Wireless_Charging_Sm_660.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518429/products/Popular_classic_4g_volte_feature_bar_phones_slim_metal_body_Popular_classic_4g_volte_feature_bar_phones_slim_metal_body_175.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518411/products/Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Professional_home_use_SUPER_4k_DIGITAL_VIDEO_CAMERA_with_3_0.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524225/products/JJRC_X12_Anti-shake_3_Axis_Gimble_GPS_Drone_with_WiFi_FPV_10_JJRC_X12_Anti-shake_3_Axis_Gimble_GPS_Drone_with_WiFi_FPV_10_188_1_x8tlbm.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524182/products/New_Design1_Heads_Infrared_Stove_single_Burner_Induction_Hob_New_Design1_Heads_Infrared_Stove_single_Burner_Induction_Hob_1658_8_pbbpgz.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524168/products/Led_Tv_New_Chinese_32_43_55_65_75_86_100_Inch_Full_Color_Sma_Led_Tv_New_Chinese_32_43_55_65_75_86_100_Inch_Full_Color_Sma_372_9_d93pfw.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524113/products/3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_858_hohhwm.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524074/products/15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb_kojpd7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524046/products/99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_143_lz0kgp.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524037/products/360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_196_9_neizqk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524027/products/500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_343_98_irlggc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524016/products/2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_654_5_sghkxp.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523798/products/3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_858_wrakoa.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523755/products/15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb_lcuksz.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523716/products/360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_196_9_jdyubk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523715/products/99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_143_q8bkmc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523711/products/500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_343_98_pnii9r.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523693/products/2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_654_5_cpmilm.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519747/products/wholesale_Fast_shipping_D1JI_Mini_2_fly_more_combo_drone_wit_wholesale_Fast_shipping_D1JI_Mini_2_fly_more_combo_drone_wit_643_5_aby5ns.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519730/products/Wholesale_laptops_15_6_Inch_6G12G_Intel_UHD_Graphics_laptops_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_Wholesale_laptops_15_6_Inch_6G12G_Intel_UHD_Graphics_laptops_s5i0tz.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519729/products/Wholesale_led_tv_100_inch_smart_tv_for_sale_Wholesale_led_tv_Wholesale_led_tv_100_inch_smart_tv_for_sale_4745_kfkwvi.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519592/products/15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_15_6_Inch_Intel_I3_N4000_J4125_Wins10_Netbook_8gb_Rom_256gb.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519570/products/2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_2021_New_Arrival_Hubsan_Zino_2_Plus_Drone_GPS_Zino_2_Quadco_654_5.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519471/products/360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_360_Degree_Wide_Angle_Panoramic_View_Indoor_Security_CCTV_IP_196_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519465/products/3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_3kva_ups_1_phase_uninterruptible_power_supply_for_computerEl_858.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519448/products/500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_500wh_Ac_Power_Station_Portable_Generator_Solar_power_system_343_98.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519419/products/99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_99_New_Used_Laptops_Chromebook_C740_High_Quality_11_Inches_143.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519256/products/China_guangzhou_factory_retail_Led_tv_70_75_80_85_86_100_120_China_guangzhou_factory_retail_Led_tv_70_75_80_85_86_100_120_1196.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519255/products/China_import_laptops_13_3_inch_win_10_cheap_all_in_one_lapto_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_China_import_laptops_13_3_inch_win_10_cheap_all_in_one_lapto.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518845/products/JJRC_X12_Anti-shake_3_Axis_Gimble_GPS_Drone_with_WiFi_FPV_10_JJRC_X12_Anti-shake_3_Axis_Gimble_GPS_Drone_with_WiFi_FPV_10_188_1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518793/products/Led_Tv_New_Chinese_32_43_55_65_75_86_100_Inch_Full_Color_Sma_Led_Tv_New_Chinese_32_43_55_65_75_86_100_Inch_Full_Color_Sma_372_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518562/products/New_Design1_Heads_Infrared_Stove_single_Burner_Induction_Hob_New_Design1_Heads_Infrared_Stove_single_Burner_Induction_Hob_1658_8.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518504/products/OEM_Laptops_Notebook_15_6inch_8_16_20_GB_RAM_SSD_128_256_512_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_OEM_Laptops_Notebook_15_6inch_8_16_20_GB_RAM_SSD_128_256_512.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518154/products/wholesale_Fast_shipping_D1JI_Mini_2_fly_more_combo_drone_wit_wholesale_Fast_shipping_D1JI_Mini_2_fly_more_combo_drone_wit_643_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518451/products/Outdoor_portable_power_station_2000W_for_EV_auto_car_Electri_Outdoor_portable_power_station_2000W_for_EV_auto_car_Electri_968.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519169/products/Diagnostic_medical_device_CONTEC_ECG1200G_ecg_monitor_12_lea_Diagnostic_medical_device_CONTEC_ECG1200G_ecg_monitor_12_lea_720.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519269/products/Cheap_Price_55_65_inch_OEM_Curving_LCD_LED_Television_4K_Sma_Cheap_Price_55_65_inch_OEM_Curving_LCD_LED_Television_4K_Sma_262_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518576/products/Nello_Newborn_4K_pocket_Gimble_Camera_Face_Tracking_Slow_Mot_Nello_Newborn_4K_pocket_Gimble_Camera_Face_Tracking_Slow_Mot_218_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518522/products/Newest_CHUWI_GemiBook_Pro_14_inch_Notebook_16GB_512GB_Intel_Newest_CHUWI_GemiBook_Pro_14_inch_Notebook_16GB_512GB_Intel_442_8.jpg"
];

/* Shuffle the URLs at runtime so pages don't show grouped identical products */
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Build product objects with name and a short description */
const productsFromUrls = (urls) =>
  urls.map((url, idx) => {
    const name = friendlyNameFromUrl(url);
    const lower = name.toLowerCase();
    const desc = (() => {
      if (lower.includes("boot")) return "Durable and stylish — great for outdoor and winter wear.";
      if (lower.includes("sneaker") || lower.includes("sneakers") || lower.includes("nike") || lower.includes("yeezy"))
        return "Comfortable sneaker for everyday wear and sports.";
      if (lower.includes("slipper") || lower.includes("loafer")) return "Casual and comfortable slip-on — great for home and casual outings.";
      if (lower.includes("oxford") || lower.includes("leather")) return "Premium leather craftsmanship for formal occasions.";
      if (lower.includes("heel") || lower.includes("pump")) return "Elevate your outfit with these stylish heels.";
      if (lower.includes("ice skate") || lower.includes("skate")) return "Specialized skate shoes for performance and style.";
      return "High quality shoes with excellent comfort and design.";
    })();
    return { id: idx + 1, name, desc, img: url };
  });

export default function Shoes() {
  // Shuffle once on component mount (keeps behavior same as Apparel & Accessories)
  const shuffledUrls = useMemo(() => shuffleArray(productUrls), []);
  const products = useMemo(() => productsFromUrls(shuffledUrls), [shuffledUrls]);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8; // exactly 8 products per page
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const pageProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [currentPage, products]);

  const goTo = (page) => {
    const p = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pageNumbers = useMemo(() => {
    const maxButtons = 7;
    if (totalPages <= maxButtons) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const half = Math.floor(maxButtons / 2);
    let start = Math.max(1, currentPage - half);
    let end = start + maxButtons - 1;
    if (end > totalPages) {
      end = totalPages;
      start = end - maxButtons + 1;
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, totalPages]);

  return (
    <div className="shoes-page">
      {/* Inject a small style override so we don't have to change Shoes.css */}
      <style>{`
        /* Ensure hero image never grows past a reasonable height on large screens */
        .shoes-hero .shoes-hero-left .shoes-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover; /* keep visual fill but constrained by max-height below */
          max-height: 60vh; /* default cap relative to viewport */
        }

        /* On larger desktop screens clamp to a fixed pixel max so it doesn't push layout */
        @media (min-width: 1200px) {
          .shoes-hero .shoes-hero-left .shoes-hero-img {
            max-height: 520px; /* adjust as needed to match the marked line */
          }
        }

        /* Make product images fit into their product card boxes without increasing card size.
           We use contain so the full image is visible and not cropped; the card size remains controlled by existing CSS. */
        .products-grid .product-card .product-media img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        /* Do not modify the small mini thumbnails (mini-1, mini-2) as requested - they remain controlled by Shoes.css */
      `}</style>

      {/* HERO */}
      <section
        className="shoes-hero"
        role="region"
        aria-label="Shoes hero"
      >
        <div className="shoes-hero-inner">
          <div className="shoes-hero-left" aria-hidden="true">
            {/* Use imported Shoes.png as a contained <img> so it stays inside the left card */}
            <img
              src={ShoesHero}
              alt="Shoes hero"
              className="shoes-hero-img"
              // Inline fallback / extra safety to cap height and preserve fit if global CSS overrides are present
              style={{ maxHeight: "60vh", width: "100%", objectFit: "cover" }}
            />
          </div>

          <div className="shoes-hero-right">
            <div className="shoes-hero-right-inner">
              <div className="shoes-kicker">ELECTRONICS</div>
              <h1 className="shoes-hero-title">Authentic electronics from the best brands.</h1>
              <p className="shoes-hero-sub">Updated weekly with new flash sales from some of the world's best brands.</p>
            </div>

            <div className="shoes-hero-mini">
              {/* small thumbnails on the bottom-right as seen in screenshot */}
              <img src={pageProducts[0]?.img || ""} alt="" className="mini-1" />
              <img src={pageProducts[1]?.img || ""} alt="" className="mini-2" />
            </div>
          </div>
        </div>
      </section>

      {/* product count and sort row */}
      <div className="shoes-toolbar">
        <div className="shoes-count">{total} Products Found</div>
        <div className="shoes-sort">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" name="sort" defaultValue="recommended">
            <option value="recommended">Recommended</option>
            <option value="new">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <main className="shoes-products" role="main">
        <div className="products-grid" aria-live="polite">
          {pageProducts.map((p) => (
            <a
              key={p.id}
              href={`/shoes/${p.id}`}
              className="product-card"
              title={`${p.name} — ${p.desc}`}
              rel="noopener"
            >
              <div className="product-media">
                {/* Product images: use object-fit contain so they don't overflow or get cropped;
                    card sizes remain controlled by Shoes.css */}
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                />
              </div>
              <div className="product-body">
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.desc}</p>
                <div className="product-actions">
                  <button type="button" className="btn-quick">Quick View</button>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* PAGINATION */}
        <nav className="shoes-pagination" aria-label="Pagination">
          <button onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1} className="pg-btn">
            Prev
          </button>

          {pageNumbers[0] > 1 && (
            <>
              <button onClick={() => goTo(1)} className="pg-btn">1</button>
              {pageNumbers[0] > 2 && <span className="pg-ellipsis">…</span>}
            </>
          )}

          {pageNumbers.map((n) => (
            <button
              key={n}
              onClick={() => goTo(n)}
              className={`pg-btn ${n === currentPage ? "active" : ""}`}
              aria-current={n === currentPage ? "page" : undefined}
            >
              {n}
            </button>
          ))}

          {pageNumbers[pageNumbers.length - 1] < totalPages && (
            <>
              {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && <span className="pg-ellipsis">…</span>}
              <button onClick={() => goTo(totalPages)} className="pg-btn">{totalPages}</button>
            </>
          )}

          <button onClick={() => goTo(currentPage + 1)} disabled={currentPage === totalPages} className="pg-btn">
            Next
          </button>
        </nav>
      </main>
    </div>
  );
}
