import React, { useMemo, useState } from "react";
import "./Shoes.css";
// IMPORT the hero image from your src tree so the bundler resolves it correctly.
// Adjust the path if your image is in a different folder under src.
import ShoesHero from "../assets/images/dashboard/accessories2.png";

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
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524404/products/Hip_hop_glasses_inlaid_with_gem_metal_frame_wooden_red_leg_g_Hip_hop_glasses_inlaid_with_gem_metal_frame_wooden_red_leg_g_182_64_ocrc5c.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524014/products/2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_2021_Hot_2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_3520_lvf734.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523699/products/2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_2021_Hot_2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_3520_ecdymd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523511/products/Rokid_Air_AR_Smart_Glasses_120_Screen_with_1080P_OLED_Foldab_Rokid_Air_AR_Smart_Glasses_120_Screen_with_1080P_OLED_Foldab_438_9_zh3mlb.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523481/products/simple_2022_sunglasses_simple_2022_sunglasses_simple_2022_sunglasses_110_cy2hje.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519760/products/Wholesale_China_Factory_men_belt_crocodile_leather_men_belts_Wholesale_China_Factory_men_belt_crocodile_leather_men_belts_404_8_btvmjp.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519757/products/Wholesale_Custom_Garment_Accessory_Nylon_Cotton_Fabric_Woven_Wholesale_Custom_Garment_Accessory_Nylon_Cotton_Fabric_Woven_1_32_cjpq6g.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519724/products/Wholesale_manufacturers_brand_eyewear_frame_optical_from_Jap_Wholesale_manufacturers_brand_eyewear_frame_optical_from_Jap_440_hz4wd2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519671/products/wooden_hexagonal_eyewear_wooden_hexagonal_eyewear_wooden_hexagonal_eyewear_444_4_a8cvw2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519664/products/x-ray_eye_protection_glasses_x-ray_eye_protection_glasses_x-ray_eye_protection_glasses_154_zef6wv.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519577/products/2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_2021_Hot_2021_Hot_Selling_Fashion_Audio_Smart_Men_Sunglasses_3520.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519294/products/Camera_on_Glasses_1080P_Video_Sunglasses_with_Camera_Wide_An_Camera_on_Glasses_1080P_Video_Sunglasses_with_Camera_Wide_An_132.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519272/products/Cheap_Factory_Price_smart_glasses_ocular_glasses_electrochro_Cheap_Factory_Price_smart_glasses_ocular_glasses_electrochro_247_5.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519266/products/China_eyewear_adhesive_gel_clip-on_Modern_silica_gelprevent_China_eyewear_adhesive_gel_clip-on_Modern_silica_gelprevent_1760.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519237/products/Competitive_Price_Sun_Protection_Hat_Outdoor_Camping_Riding_Competitive_Price_Sun_Protection_Hat_Outdoor_Camping_Riding_299_94.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519161/products/Drop_ShippingCardot_China_Automobile_Accessories_Moto_Online_Drop_ShippingCardot_China_Automobile_Accessories_Moto_Online_203_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519153/products/Eco-friendly_transparent_optical_eyeglass_glasses_Part_Spect_Eco-friendly_transparent_optical_eyeglass_glasses_Part_Spect_2080.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519089/products/Fashion_18K_Gold_Half_Glasses_Men_s_Business_Casual_Eyewear_Fashion_18K_Gold_Half_Glasses_Men_s_Business_Casual_Eyewear_5875.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519081/products/Fashion_Hat_Ladies_Oversize_Straw_Boater_Extra_Large_Brim_Wh_Fashion_Hat_Ladies_Oversize_Straw_Boater_Extra_Large_Brim_Wh_177_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518983/products/HUAWEI_smart_eyewear_original_sunglasses_SMART_ALIO-C1_blue_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_HUAWEI_smart_eyewear_original_sunglasses_SMART_ALIO-C1_blue.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518980/products/HUAWEI_X_Gentle_M_smart_Eyewear_SMART_JACKBYE-01_smart_glass_HUAWEI_X_Gentle_M_smart_Eyewear_SMART_JACKBYE-01_smart_glass_404_8.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518918/products/Hip_hop_glasses_inlaid_with_gem_metal_frame_wooden_red_leg_g_Hip_hop_glasses_inlaid_with_gem_metal_frame_wooden_red_leg_g_182_64.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518818/products/KIBO_Custom_Luxury_Eyewear_Hip_Hop_Glasses_Iced_Out_Metal_Fr_KIBO_Custom_Luxury_Eyewear_Hip_Hop_Glasses_Iced_Out_Metal_Fr_533_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518699/products/Men_Breathable_Mesh_Summer_Hat_Newsboy_Beret_Ivy_Cap_Cabbie_Men_Breathable_Mesh_Summer_Hat_Newsboy_Beret_Ivy_Cap_Cabbie_159_3.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518537/products/New_Style_HipHop_Iced_Out_Glasses_Men_s_Fashion_Sun_Glasses_New_Style_HipHop_Iced_Out_Glasses_Men_s_Fashion_Sun_Glasses_123_75.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518372/products/Rokid_Air_AR_Smart_Glasses_120_Screen_with_1080P_OLED_Foldab_Rokid_Air_AR_Smart_Glasses_120_Screen_with_1080P_OLED_Foldab_438_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518164/products/simple_2022_sunglasses_simple_2022_sunglasses_simple_2022_sunglasses_110.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781515274/products/x-ray_eye_protection_glasses_x-ray_eye_protection_glasses_x-ray_eye_protection_glasses_154.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781515273/products/wooden_hexagonal_eyewear_wooden_hexagonal_eyewear_wooden_hexagonal_eyewear_444_4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524160/products/Luxury_Automatic_Buckle_Belt_Head_Genuine_Crocodile_Leather_Luxury_Automatic_Buckle_Belt_Head_Genuine_Crocodile_Leather_764_62_n5r0im.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524149/products/Luxury18k_Gold_Glasses_Frames_Fashion_Customizable_Eyewears_Luxury18k_Gold_Glasses_Frames_Fashion_Customizable_Eyewears_1437_5_obj9sy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519653/products/YPOO_52CM_Large_running_belt_electronic_home_tread_YPOO_52CM_YPOO_52CM_Large_running_belt_electronic_home_tread_361_9_j4vzdc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519310/products/Borregls_Sterling_Silver_Wood_Glasses_Men_Rimless_Eyeglasses_Borregls_Sterling_Silver_Wood_Glasses_Men_Rimless_Eyeglasses_181_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518777/products/Luxury_Automatic_Buckle_Belt_Head_Genuine_Crocodile_Leather_Luxury_Automatic_Buckle_Belt_Head_Genuine_Crocodile_Leather_764_62.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518775/products/Luxury18k_Gold_Glasses_Frames_Fashion_Customizable_Eyewears_Luxury18k_Gold_Glasses_Frames_Fashion_Customizable_Eyewears_1437_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518552/products/New_Men_s_Leather_Belts_Pin_Belts_Waistband_Waist_Strap_Genu_New_Men_s_Leather_Belts_Pin_Belts_Waistband_Waist_Strap_Genu_236_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524638/products/Special_Pin_Faberge_Style_Material_Pearl_Clasp_type_Butterfl_Special_Pin_Faberge_Style_3520_heqohp.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524360/products/Hot_Selling_Best_Swimming_Goggles_Sport_Eyewear_Racing_Smart_Hot_Selling_Best_Swimming_Goggles_Sport_Eyewear_Racing_Smart_328_9_y3jpb5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524136/products/Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_156_i2ud5a.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524132/products/Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_NaN_vqwatj.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524095/products/3_colors_with_stunning_colors_optical_frames_women_titanium_3_colors_with_stunning_colors_optical_frames_women_titanium_239_8_vemhzt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523792/products/3_colors_with_stunning_colors_optical_frames_women_titanium_3_colors_with_stunning_colors_optical_frames_women_titanium_239_8_wcty6b.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519462/products/3_colors_with_stunning_colors_optical_frames_women_titanium_3_colors_with_stunning_colors_optical_frames_women_titanium_239_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519008/products/Gogloo_HD_sunglasses_camera_with_remote_control_mini_cams_vi_Gogloo_HD_sunglasses_camera_with_remote_control_mini_cams_vi_132.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518896/products/Hot_Selling_Best_Swimming_Goggles_Sport_Eyewear_Racing_Smart_Hot_Selling_Best_Swimming_Goggles_Sport_Eyewear_Racing_Smart_328_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518716/products/Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_156.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518712/products/Manufacturer_Price_Tall_Top_100_Felt_Hats_Black_Color_Rabbi_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_NaN.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518327/products/Special_Pin_Faberge_Style_Material_Pearl_Clasp_type_Butterfl_Special_Pin_Faberge_Style_3520.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524761/products/new_fashion_design_women_genuine_leather_round_bag_2022_with_new_fashion_design_women_genuine_leather_round_bag_2022_with_151_8_acxwtj.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524694/products/online-shopping_diora_bag_tote_luxury_handbags_for_women_202_online-shopping_diora_bag_tote_luxury_handbags_for_women_202_78_dstklw.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524594/products/top_original_2021_famous_designer_handbags_bag_brand_woman_f_top_original_2021_famous_designer_handbags_bag_brand_woman_f_52_8_rybgch.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524410/products/High_quality_handbag_oem_womens_genuine_leather_branded_bag_High_quality_handbag_oem_womens_genuine_leather_branded_bag_605_szdf06.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524409/products/High_quality_Luxury_Ladies_Winter_Fashion_bags_New_Design_Ju_High_quality_Luxury_Ladies_Winter_Fashion_bags_New_Design_Ju_234_m9lm02.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524407/products/High_quality_hand_bag_bolsa_cotton_canvas_tote_bag_custom_ha_High_quality_hand_bag_bolsa_cotton_canvas_tote_bag_custom_ha_242_mkzuwl.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524361/products/Hot_sale_sac_a_main_hand_bag_women_custom_tote_bag_canvas_to_Hot_sale_sac_a_main_hand_bag_women_custom_tote_bag_canvas_to_364_dcpjcl.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524348/products/Hot_selling_Travel_Hand_Python_Handbag_Turkey_4pcs_Set_Bag_f_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_NaN_sh052r.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524203/products/online-shopping_diora_bag_tote_luxury_handbags_for_women_202_online-shopping_diora_bag_tote_luxury_handbags_for_women_202_78_trtjel.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524200/products/Wholesale_Fashion_Ladies_Designers_Hand_Women_Luxury_Bag_Gen_Wholesale_Fashion_Ladies_Designers_Hand_Women_Luxury_Bag_Gen_341_mgrunl.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524171/products/leather_bag_women_Brand_package_women_bags_handbag_Manual_cu_leather_bag_women_Brand_package_women_bags_handbag_Manual_cu_487_5_rwpchr.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524150/products/Luxury_Men_s_Briefcase_top_cowhide_leather_Fashion_man_offic_Luxury_Men_s_Briefcase_top_cowhide_leather_Fashion_man_offic_192_4_jrhy2u.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524082/products/11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_49_5_xzlqbb.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524020/products/2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_208_66_dtdmbg.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523760/products/11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_49_5_xlf7al.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523697/products/2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_208_66_vvhsd9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523681/products/2021Women_s_luxury_handbag_first_lady_bag_raw_boa_skin_high_2021Women_s_luxury_handbag_first_lady_bag_raw_boa_skin_high_550_caywh6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523657/products/2022_hot_sale_smart_WIFI_Version_Portable_LED_Backpack_Mobil_2022_hot_sale_smart_WIFI_Version_Portable_LED_Backpack_Mobil_48_4_wteioh.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523632/products/2022_Popular_Genuine_python_tote_women_exotic_skin_handbag_c_2022_Popular_Genuine_python_tote_women_exotic_skin_handbag_c_313_5_r5jwgt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523523/products/Real_leather_designer_women_hand_bags_handbags_for_women_lux_Real_leather_designer_women_hand_bags_handbags_for_women_lux_278_99_biz1bi.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519832/products/Togo_Leather_Handmade_honey_wax_platinum_bag_imported_calf_l_Togo_Leather_Handmade_honey_wax_platinum_bag_imported_calf_l_558_75_fgqwsz.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519829/products/top_original_2021_famous_designer_handbags_bag_brand_woman_f_top_original_2021_famous_designer_handbags_bag_brand_woman_f_52_8_fbbgij.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519824/products/TOP_Quality_Made_in_Italy_Classic_Alyce_Lady_s_bag_Top_doubl_TOP_Quality_Made_in_Italy_Classic_Alyce_Lady_s_bag_Top_doubl_195_wyg8pg.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519811/products/travel_luggage_bag_for_men_large_keepall_camping_bags_sport_travel_luggage_bag_for_men_large_keepall_camping_bags_sport_257_4_noxtfq.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519756/products/Wholesale_custom_high_quality_tote_neoprene_travel_hand-knit_Wholesale_custom_high_quality_tote_neoprene_travel_hand-knit_44_udb2bv.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519749/products/Wholesale_Fashion_Ladies_Designers_Hand_Women_Luxury_Bag_Gen_Wholesale_Fashion_Ladies_Designers_Hand_Women_Luxury_Bag_Gen_341_cxnj6b.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519726/products/Wholesale_luxury_brand_name_bag_Senior_designer_top_quality_Wholesale_luxury_brand_name_bag_Senior_designer_top_quality_239_2_tvr0xt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519669/products/Woqi_Mountaintop_bag_60_10L_Hiking_outdoor_camping_Mountaine_Woqi_Mountaintop_bag_60_10L_Hiking_outdoor_camping_Mountaine_33_22_fjjwxq.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519602/products/11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_11_Fashion_Designer_Famous_Brands_Crossbody_Bags_Women_Luxur_49_5.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519578/products/2021Women_s_luxury_handbag_first_lady_bag_raw_boa_skin_high_2021Women_s_luxury_handbag_first_lady_bag_raw_boa_skin_high_550.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519569/products/2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_2021_Lightweight_PU_Leather_Cross-body_Bag_Female_Opentops_N_208_66.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519518/products/2022_Popular_Genuine_python_tote_women_exotic_skin_handbag_c_2022_Popular_Genuine_python_tote_women_exotic_skin_handbag_c_313_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519513/products/2022_Wholesale_Hot_Selling_Ladies_Mini_Bags_Top_Quality_Tren_2022_Wholesale_Hot_Selling_Ladies_Mini_Bags_Top_Quality_Tren_893_2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519506/products/2022_hot_sale_smart_WIFI_Version_Portable_LED_Backpack_Mobil_2022_hot_sale_smart_WIFI_Version_Portable_LED_Backpack_Mobil_48_4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519355/products/BLACK_LEATHER_SHOULDER_BAG_6897_WITH_RHINESTONES_FOR_WOMEN_B_BLACK_LEATHER_SHOULDER_BAG_6897_WITH_RHINESTONES_FOR_WOMEN_328_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519348/products/Bamboo_Handle_Handbags_For_Women_Luxury_Designer_Tote_Handba_Bamboo_Handle_Handbags_For_Women_Luxury_Designer_Tote_Handba_118_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519309/products/Brand_New_Mini_Designer_women_s_bags_For_Lady_Crossbody_Bag_Brand_New_Mini_Designer_women_s_bags_For_Lady_Crossbody_Bag_325.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519307/products/Brand_bags_women_handbags_luxury_crocodile_leather_women_s_b_Brand_bags_women_handbags_luxury_crocodile_leather_women_s_b_495.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519279/products/Chain_Crossbody_Shoulder_Bag_Leopard_Real_Mink_Fur_Hand_Bags_Chain_Crossbody_Shoulder_Bag_Leopard_Real_Mink_Fur_Hand_Bags_275.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519261/products/China_Wholesale_Women_Hand_Bags_Leather_Handbag_For_Girl_Chi_China_Wholesale_Women_Hand_Bags_Leather_Handbag_For_Girl_409_2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519257/products/China_wholesale_market_hot_selling_feminine_crocodile_bag_Ch_China_wholesale_market_hot_selling_feminine_crocodile_bag_5850.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519241/products/Classic_design_women_genuine_crocodile_skin_leather_handbag_Classic_design_women_genuine_crocodile_skin_leather_handbag_812_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519240/products/Comfort_renowned_high_quality_custom_bags_women_handbags_lad_Comfort_renowned_high_quality_custom_bags_women_handbags_lad_1662_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519218/products/Custom_Genuine_Leather_Travel_Weekender_Overnight_Duffel_Bag_Custom_Genuine_Leather_Travel_Weekender_Overnight_Duffel_Bag_50_96.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519209/products/Custom_Travelling_Bags_Foldable_Carry_On_Ride_On_Children_Ki_Custom_Travelling_Bags_Foldable_Carry_On_Ride_On_Children_Ki_85_36.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519208/products/Custom_Logo_Heavy_Red_Lady_Underarm_Bag_Expensive_Vegan_leat_Custom_Logo_Heavy_Red_Lady_Underarm_Bag_Expensive_Vegan_leat_1134_35.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519176/products/Designer_Cheap_Ladies_Grid_Tote_Bags_Luxury_Women_Bags_Handb_Designer_Cheap_Ladies_Grid_Tote_Bags_Luxury_Women_Bags_Handb_735.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519175/products/Designer_Handbag_Famous_Brand_2021_Designer_Bag_Handbag_Wome_Designer_Handbag_Famous_Brand_2021_Designer_Bag_Handbag_Wome_52_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519140/products/Elegant_genuine_fashionable_leather_luxury_women_bags_handba_Elegant_genuine_fashionable_leather_luxury_women_bags_handba_825.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519085/products/Fashion_Designer_Woven_Cross_Armpit_Hobo_Knot_Bags_Ladies_Ha_Fashion_Designer_Woven_Cross_Armpit_Hobo_Knot_Bags_Ladies_Ha_290_79.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519083/products/Fashion_Handbag_Canvas_Bag_Women_s_Portable_Platinum_Cowhide_Fashion_Handbag_Canvas_Bag_Women_s_Portable_Platinum_Cowhide_41_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519079/products/Fashion_Luxury_Quilted_Handbag_Sets_Crossbody_Handbags_Bags_Fashion_Luxury_Quilted_Handbag_Sets_Crossbody_Handbags_Bags_251_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519074/products/Fashion_Luxury_Handbags_Women_Womens_Bag_Branded_Bags_Wholes_Fashion_Luxury_Handbags_Women_Womens_Bag_Branded_Bags_Wholes_225_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519072/products/Fashion_Women_Tote_Bag_Daily_Genuine_Leather_Handbag_Shoulde_Fashion_Women_Tote_Bag_Daily_Genuine_Leather_Handbag_Shoulde_227_37.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519066/products/Fashion_wooden_handbag_single_shoulder_bag_dog_tooth_crossbo_Fashion_wooden_handbag_single_shoulder_bag_dog_tooth_crossbo_208.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519064/products/Fashion_new_design_real_leather_men_s_backpack_high_quality_Fashion_new_design_real_leather_men_s_backpack_high_quality_82_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519034/products/GIOVANNI_GUIDI_Fashion_Luxury_Pu_Leather_Ladies_Shoulder_Bag_GIOVANNI_GUIDI_Fashion_Luxury_Pu_Leather_Ladies_Shoulder_Bag_168_87.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518994/products/HD30-089_Trending_Products_Women_Bag_Handbag_Crossbody_Bags_HD30-089_Trending_Products_Women_Bag_Handbag_Crossbody_Bags_1765_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518974/products/Hand-made_embroidered_ladies_handbag_trapezoid_genuine_leath_Hand-made_embroidered_ladies_handbag_trapezoid_genuine_leath_1100.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518972/products/Handwork_leather_tote_bag_lady_s_satchel_bags_Handwork_leath_Handwork_leather_tote_bag_lady_s_satchel_bags_765_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518971/products/Handmade_Custom_Leather_Duffle_bags_for_Men_and_wholesale_Le_Handmade_Custom_Leather_Duffle_bags_for_Men_and_wholesale_Le_76_89.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518966/products/Handbag_Bags_For_Luxury_Ladies_Tote_Bag_Women_made_in_Italy_Handbag_Bags_For_Luxury_Ladies_Tote_Bag_Women_made_in_Italy_2032_29.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518965/products/Handbags_Crossbody_Bag_Tote_Bag_New_Arrival_Designer_Women_P_Handbags_Crossbody_Bag_Tote_Bag_New_Arrival_Designer_Women_P_299.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518953/products/High_Quality_Brand_new_shoulder_bag_designer_handbags_famous_High_Quality_Brand_new_shoulder_bag_designer_handbags_famous_207.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518939/products/High_Quality_Tote_Bag_Women_Hand_Bags_Real_Fox_Fur_Shoulder_High_Quality_Tote_Bag_Women_Hand_Bags_Real_Fox_Fur_Shoulder_275.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518929/products/High_quality_Luxury_Ladies_Winter_Fashion_bags_New_Design_Ju_High_quality_Luxury_Ladies_Winter_Fashion_bags_New_Design_Ju_234.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518924/products/High_quality_hand_bag_bolsa_cotton_canvas_tote_bag_custom_ha_High_quality_hand_bag_bolsa_cotton_canvas_tote_bag_custom_ha_242.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518921/products/High_quality_handbag_oem_womens_genuine_leather_branded_bag_High_quality_handbag_oem_womens_genuine_leather_branded_bag_605.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518886/products/Hot_selling_Travel_Hand_Python_Handbag_Turkey_4pcs_Set_Bag_f_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_NaN.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518884/products/Hot_sale_sac_a_main_hand_bag_women_custom_tote_bag_canvas_to_Hot_sale_sac_a_main_hand_bag_women_custom_tote_bag_canvas_to_364.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518773/products/Luxury_Business_Document_Bags_Genuine_Leather_Large_Capacity_Luxury_Business_Document_Bags_Genuine_Leather_Large_Capacity_39_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518770/products/Luxury_Men_s_Briefcase_top_cowhide_leather_Fashion_man_offic_Luxury_Men_s_Briefcase_top_cowhide_leather_Fashion_man_offic_192_4.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518768/products/Luxury_Exotic_Skin_Bags_Genuine_Python_Leather_Handbag_for_W_Luxury_Exotic_Skin_Bags_Genuine_Python_Leather_Handbag_for_W_351.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518757/products/Luxury_Women_s_Handbag_for_Python_Handbag_Real_Python_Skin_Luxury_Women_s_Handbag_for_Python_Handbag_Real_Python_Skin_297.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518742/products/M81266_NANO_NOE_BAG_M81266_NANO_NOE_BAG_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_2288.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518726/products/Made_in_Italy_BRIGIDA_LEATHER_POWDER_PINK_Luxury_Bag_for_Cla_Made_in_Italy_BRIGIDA_LEATHER_POWDER_PINK_Luxury_Bag_for_Cla_478_13.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518718/products/Made_in_Italy_URSULA_3SB_ROCK_PYTHON_Luxury_Bag_for_party_Made_in_Italy_URSULA_3SB_ROCK_PYTHON_Luxury_Bag_for_party_756_25.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518693/products/Men_Duffel_Bag_Travel_Bags_Genuine_Leather_Luxury_FG_Antonio_Men_Duffel_Bag_Travel_Bags_Genuine_Leather_Luxury_FG_Antonio_168_99.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518569/products/New_Arrival_Luxury_Modern_Carved_Genuine_Leather_Bag_Classic_New_Arrival_Luxury_Modern_Carved_Genuine_Leather_Bag_Classic_234.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518540/products/New_Style_Fashion_Women_Fox_Fur_Tote_Bag_Women_Luxury_Hand_B_New_Style_Fashion_Women_Fox_Fur_Tote_Bag_Women_Luxury_Hand_B_162_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518535/products/New_arrival_tooling_leather_craft_shoulder_bag_for_ladies_20_New_arrival_tooling_leather_craft_shoulder_bag_for_ladies_20_287_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518534/products/New_arrival_tooling_leather_craft_hand_bag_for_ladies_2022_n_New_arrival_tooling_leather_craft_hand_bag_for_ladies_2022_n_341.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518453/products/Original_high_quality_ladies_messenger_bag_womens_luxury_han_Original_high_quality_ladies_messenger_bag_womens_luxury_han_50.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518388/products/Real_leather_designer_women_hand_bags_handbags_for_women_lux_Real_leather_designer_women_hand_bags_handbags_for_women_lux_278_99.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518282/products/TOP_Quality_Made_in_Italy_Classic_Alyce_Lady_s_bag_Top_doubl_TOP_Quality_Made_in_Italy_Classic_Alyce_Lady_s_bag_Top_doubl_195.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518264/products/Togo_Leather_Handmade_honey_wax_platinum_bag_imported_calf_l_Togo_Leather_Handmade_honey_wax_platinum_bag_imported_calf_l_558_75.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518163/products/top_original_2021_famous_designer_handbags_bag_brand_woman_f_top_original_2021_famous_designer_handbags_bag_brand_woman_f_52_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518156/products/travel_luggage_bag_for_men_large_keepall_camping_bags_sport_travel_luggage_bag_for_men_large_keepall_camping_bags_sport_257_4.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524357/products/Hot_sell_MCM_Crossbody_bag_24K_gold_plated_metal_decoration_Hot_sell_MCM_Crossbody_bag_24K_gold_plated_metal_decoration_146_9_ybklkk.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524116/products/00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_skiuyy.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524115/products/00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate__We_are_a_leading_marketing_agency_that_utilizes_over_10_year__00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_zhivda.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523818/products/00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_ninylw.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523814/products/00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate__We_are_a_leading_marketing_agency_that_utilizes_over_10_year__00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_reo5hr.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519636/products/products/00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate__We_are_a_leading_marketing_agency_that_utilizes_over_10_year__00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519635/products/products/00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519626/products/00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate__We_are_a_leading_marketing_agency_that_utilizes_over_10_year__00.580.4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519625/products/00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate_We_are_a_leading_marketing_agency_that_utilizes_over_10_year_00_580_4473_High_Quality_SM52_Plate_Clamp_Auto_Air_Bag_Plate.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518885/products/Hot_sell_MCM_Crossbody_bag_24K_gold_plated_metal_decoration_Hot_sell_MCM_Crossbody_bag_24K_gold_plated_metal_decoration_146_9.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518766/products/Luxury_Ladies_Hand_Bags_Branded_Quilted_Chain_Crossbody_Bags_Luxury_Ladies_Hand_Bags_Branded_Quilted_Chain_Crossbody_Bags_770.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524697/products/online_shopping_replicate_luxury_designer_handbags_famous_br_online_shopping_replicate_luxury_designer_handbags_famous_br_241_5_jn7ykv.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524162/products/Light_luxury_brand_PVC_underarm_bag_for_women_large_capacity_Light_luxury_brand_PVC_underarm_bag_for_women_large_capacity_839_86_du47gc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524049/products/80L_Professional_Mountaineering_Military_Back_Pack_80L_Profe_80L_Professional_Mountaineering_Military_Back_Pack_36_21_grpi4l.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523732/products/80L_Professional_Mountaineering_Military_Back_Pack_80L_Profe_80L_Professional_Mountaineering_Military_Back_Pack_36_21_tk6m6v.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519499/products/2023_Luxury_Designer_Fashion_Leather_PursesHandbags_Famous_B_2023_Luxury_Designer_Fashion_Leather_PursesHandbags_Famous_B_208.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519493/products/2023_Luxury_Square_Fur_Bag_Genuine_Mink_Fur_Handbags_for_Wom_2023_Luxury_Square_Fur_Bag_Genuine_Mink_Fur_Handbags_for_Wom_167_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519431/products/80L_Professional_Mountaineering_Military_Back_Pack_80L_Profe_80L_Professional_Mountaineering_Military_Back_Pack_36_21.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519203/products/Custom_logo_hiking_backpacks_large_capacity_waterproof_outdo_Custom_logo_hiking_backpacks_large_capacity_waterproof_outdo_39_49.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518922/products/High_quality_light_luxury_fox_fur_handbag_winter_color_fox_f_High_quality_light_luxury_fox_fur_handbag_winter_color_fox_f_453_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518783/products/Light_luxury_brand_PVC_underarm_bag_for_women_large_capacity_Light_luxury_brand_PVC_underarm_bag_for_women_large_capacity_839_86.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518755/products/Luxury_brand_design_multifunctional_fashion_backpacks_high_q_Luxury_brand_design_multifunctional_fashion_backpacks_high_q_42_96.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524202/products/The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_866_14_aszqtd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523412/products/The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_866_14_n9suq1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519710/products/Wholesales_boneng_electric_appliance_belt_drive_ebike_72v150_Wholesales_boneng_electric_appliance_belt_drive_ebike_72v150_1573_ei0ksd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519673/products/Women_winter_100_Genuine_Sable_Fur_Hooded_Scarf_Warm_Mink_F_Women_winter_100_Genuine_Sable_Fur_Hooded_Scarf_Warm_Mink_F_200_vtq4gk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519115/products/FSM171_Multifunction_Trolley_Cosmetic_Case_Rolling_Luggage_T_FSM171_Multifunction_Trolley_Cosmetic_Case_Rolling_Luggage_T_584_85.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518270/products/The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_The_black_Cosmetic_bag_for_women_Cowhide_inner_material_Nile_866_14.jpg"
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
              <div className="shoes-kicker">ACCESSORIES</div>
              <h1 className="shoes-hero-title">Authentic accessories from the best brands.</h1>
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
