import React, { useMemo, useState } from "react";
import "./Shoes.css";
// IMPORT the hero image from your src tree so the bundler resolves it correctly.
// Adjust the path if your image is in a different folder under src.
import ShoesHero from "../assets/images/dashboard/furniture2.png";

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
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524809/products/luxury_push_chair_foldable_portable_lightweight_sitting_recl_luxury_push_chair_foldable_portable_lightweight_sitting_recl_113_3_p2hdyo.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524763/products/new_design_elegant_home_salon_furniture_sets_sofa_set_lounge_new_design_elegant_home_salon_furniture_sets_sofa_set_lounge_1297_4_lnikd6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524389/products/Home_Furniture_Modern_Fabric_Sectional_Sofa_L_Shaped_Corner_Home_Furniture_Modern_Fabric_Sectional_Sofa_L_Shaped_Corner_2623_75_hyub3j.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524315/products/Italy_modern_leather_u_l_shape_sectional_sofa_set_with_wood_Italy_modern_leather_u_l_shape_sectional_sofa_set_with_wood_3168_djp4zo.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524219/products/Kimon_Ceramic_Tembar_Board_W1200_oval_living_room_sofa_table_Kimon_Ceramic_Tembar_Board_W1200_oval_living_room_sofa_table_306_26_q5dsbh.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524201/products/Modern_Italian_Leather_sofa_design_metal_corner_lounges_and_Modern_Italian_Leather_sofa_design_metal_corner_lounges_and_291_5_vsmdyt.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524181/products/Modern_Divan_Live_Leather_Sofa_Set_Home_Furniture_Living_Roo_Modern_Divan_Live_Leather_Sofa_Set_Home_Furniture_Living_Roo_940_8_ievfqd.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524165/products/Living_Room_Modern_Furniture_Designs_Leather_L_Shape_Section_Living_Room_Modern_Furniture_Designs_Leather_L_Shape_Section_550_om9vty.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524147/products/luxury_push_chair_foldable_portable_lightweight_sitting_recl_luxury_push_chair_foldable_portable_lightweight_sitting_recl_113_3_yqcuxh.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523536/products/Queen_Loft_Bed_Space_Saving_Dormitory_Bedroom_Furniture_with_Queen_Loft_Bed_Space_Saving_Dormitory_Bedroom_Furniture_with_1100_qmk9en.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523476/products/Slate_coffee_table_TV_cabinet_combination_light_luxury_moder_Slate_coffee_table_TV_cabinet_combination_light_luxury_moder_614_9_dgglzr.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523463/products/Sofa_Set_Furniture_Modern_Leather_Living_Room_Sofas_Sofa_Set_Sofa_Set_Furniture_Modern_Leather_Living_Room_Sofas_546_48_l7jcrt.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519799/products/Uland_Outdoor_Party_Tables_And_Chairs_Coffee_Table_Set_Squar_Uland_Outdoor_Party_Tables_And_Chairs_Coffee_Table_Set_Squar_272_66_x0iffk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519727/products/Wholesale_Living_Room_Furniture_L_Type_Of_Sofa_Sets_Wholesal_Wholesale_Living_Room_Furniture_L_Type_Of_Sofa_Sets_308_iyzipm.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519599/products/126339_Quanu_luxury_modern_white_dresser_bedroom_furniture_f_126339_Quanu_luxury_modern_white_dresser_bedroom_furniture_f_258_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519401/products/All_kinds_of_aluminum_patio_chair_folding_chair_aluminum_All_All_kinds_of_aluminum_patio_chair_folding_chair_aluminum_275.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519353/products/BRAND_NEW_HOME_FURNITURE_READY_TO_SHIP_EUROPEAN_SOFA_SET_STY_BRAND_NEW_HOME_FURNITURE_READY_TO_SHIP_EUROPEAN_SOFA_SET_STY_660.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519344/products/Bedroom_furniture_saving_space_folding_wall_bed_murphy_beds_Bedroom_furniture_saving_space_folding_wall_bed_murphy_beds_1292_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519340/products/Bedroom_sets_smart_furniture_save_space_folding_wooden_wall_Bedroom_sets_smart_furniture_save_space_folding_wooden_wall_688_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519224/products/Creative_Leisure_Armrest_Single_Sofa_Chair_Furniture_Comfort_Creative_Leisure_Armrest_Single_Sofa_Chair_Furniture_Comfort_368_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519211/products/Custom_italian_high-end_modular_sectional_leather_sofa_moder_Custom_italian_high-end_modular_sectional_leather_sofa_moder_1300.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519202/products/Custom_made_office_desk_acrylic_solid_surface_unique_design_Custom_made_office_desk_acrylic_solid_surface_unique_design_849_6.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519194/products/DG_Luxury_house_furniture_modern_divanI_genuine_leather_fami_DG_Luxury_house_furniture_modern_divanI_genuine_leather_fami_2500.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519192/products/Customized_hotel_furniture_factory_5_star_modern_design_hote_Customized_hotel_furniture_factory_5_star_modern_design_hote_2700.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519177/products/Dental_equipments_unit_gnatus_types_of_dental_chair_instrume_Dental_equipments_unit_gnatus_types_of_dental_chair_instrume_1045.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519158/products/Dubai_classic_fabric_sofa_sets_italian_living_room_furniture_Dubai_classic_fabric_sofa_sets_italian_living_room_furniture_2310.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519105/products/Factory_Sale_Leisure_Stackable_Wpc_Picnic_Table_Outdoor_Coff_Factory_Sale_Leisure_Stackable_Wpc_Picnic_Table_Outdoor_Coff_523_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519099/products/Factory_Wholesale_Smart_Office_Table_Electric_Desk_Standing_Factory_Wholesale_Smart_Office_Table_Electric_Desk_Standing_435_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519050/products/Foshan_Realgres_Simple_Design_Modular_Living_Room_Sofa_Moder_Foshan_Realgres_Simple_Design_Modular_Living_Room_Sofa_Moder_2874_15.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519047/products/Foshan_furniture_market_classic_European_luxury_royal_king_s_Foshan_furniture_market_classic_European_luxury_royal_king_s_1174_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518913/products/Home_Furniture_Modern_Fabric_Sectional_Sofa_L_Shaped_Corner_Home_Furniture_Modern_Fabric_Sectional_Sofa_L_Shaped_Corner_2623_75.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518842/products/Italy_modern_leather_u_l_shape_sectional_sofa_set_with_wood_Italy_modern_leather_u_l_shape_sectional_sofa_set_with_wood_3168.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518820/products/Kimon_Ceramic_Tembar_Board_W1200_oval_living_room_sofa_table_Kimon_Ceramic_Tembar_Board_W1200_oval_living_room_sofa_table_306_26.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518788/products/Living_Room_Modern_Furniture_Designs_Leather_L_Shape_Section_Living_Room_Modern_Furniture_Designs_Leather_L_Shape_Section_550.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518740/products/MIGE_Manufacturer_Commercial_Furniture_3D_Adjustable_Mesh_Ch_MIGE_Manufacturer_Commercial_Furniture_3D_Adjustable_Mesh_Ch_314_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518673/products/Modern_Couches_Genuine_Leather_Cheap_Sofas_Living_Room_Sofa_Modern_Couches_Genuine_Leather_Cheap_Sofas_Living_Room_Sofa_578_16.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518672/products/Modern_Leather_Living_Room_Sofa_Set_7_Seater_L_U_Shaped_Recl_Modern_Leather_Living_Room_Sofa_Set_7_Seater_L_U_Shaped_Recl_638.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518671/products/Modern_Italian_Leather_sofa_design_metal_corner_lounges_and_Modern_Italian_Leather_sofa_design_metal_corner_lounges_and_291_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518669/products/Modern_Divan_Live_Leather_Sofa_Set_Home_Furniture_Living_Roo_Modern_Divan_Live_Leather_Sofa_Set_Home_Furniture_Living_Roo_940_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518667/products/Modern_leather_sectional_sofa_living_room_furniture_sofa_set_Modern_leather_sectional_sofa_living_room_furniture_sofa_set_799_24.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518666/products/Modern_luxury_office_double_side_cabinet_L-shaped_boss_CEO_d_Modern_luxury_office_double_side_cabinet_L-shaped_boss_CEO_d_264.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518664/products/Modern_design_smart_bed_with_dressing_table_multi_functional_Modern_design_smart_bed_with_dressing_table_multi_functional_855_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518580/products/NOVA_11NAA034_High_Gloss_White_Modern_Sleeping_Room_Wardrobe_NOVA_11NAA034_High_Gloss_White_Modern_Sleeping_Room_Wardrobe_270_6.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518515/products/Nordic_Style_Fabric_Sofa_Modern_Living_Room_L-shape_Sofa_Tec_Nordic_Style_Fabric_Sofa_Modern_Living_Room_L-shape_Sofa_Tec_760_1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518401/products/Queen_Loft_Bed_Space_Saving_Dormitory_Bedroom_Furniture_with_Queen_Loft_Bed_Space_Saving_Dormitory_Bedroom_Furniture_with_1100.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518333/products/Slate_coffee_table_TV_cabinet_combination_light_luxury_moder_Slate_coffee_table_TV_cabinet_combination_light_luxury_moder_614_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518327/products/Sofa_Set_Furniture_Modern_Leather_Living_Room_Sofas_Sofa_Set_Sofa_Set_Furniture_Modern_Leather_Living_Room_Sofas_546_48.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518241/products/Uland_Outdoor_Party_Tables_And_Chairs_Coffee_Table_Set_Squar_Uland_Outdoor_Party_Tables_And_Chairs_Coffee_Table_Set_Squar_272_66.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524368/products/Hot_sale_home_furniture_saving_space_wood_wall_beds_murphy_b_Hot_sale_home_furniture_saving_space_wood_wall_beds_murphy_b_859_1_oke7ts.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519731/products/Wholesale_hot_sale_multi-function_smart_furniture_home_fabri_Wholesale_hot_sale_multi-function_smart_furniture_home_fabri_605_mrv0fk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519270/products/Cheap_Wholesale_Modern_Storage_Stretch_Sofa_Bed_Home_Furnitu_Cheap_Wholesale_Modern_Storage_Stretch_Sofa_Bed_Home_Furnitu_390.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519064/products/Fashionable_Modern_Home_Furniture_Leisure_Sofas_For_Living_R_Fashionable_Modern_Home_Furniture_Leisure_Sofas_For_Living_R_458_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518910/products/Home_Furniture_Factory_Price_tv_stand_living_room_furniture_Home_Furniture_Factory_Price_tv_stand_living_room_furniture_434_89.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518891/products/Hot_sale_home_furniture_saving_space_wood_wall_beds_murphy_b_Hot_sale_home_furniture_saving_space_wood_wall_beds_murphy_b_859_1.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518670/products/Modern_Home_Furniture_Couches_Upholstered_Fabric_Living_Room_Modern_Home_Furniture_Couches_Upholstered_Fabric_Living_Room_4045_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518590/products/Multifunction_Modern_Home_Furniture_Folding_Living_Room_Lift_Multifunction_Modern_Home_Furniture_Folding_Living_Room_Lift_550.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518568/products/New_Arrivals_Luxury_Home_Furniture_Antique_Solid_Wood_Living_New_Arrivals_Luxury_Home_Furniture_Antique_Solid_Wood_Living_2113_98.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524811/products/luxurious_home_office_desk_Modern_design_computer_desks_gami_luxurious_home_office_desk_Modern_design_computer_desks_gami_462_5_npezvc.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524781/products/modern_european_solid_wood_bed_Fashion_Carved_french_bedroom_modern_european_solid_wood_bed_Fashion_Carved_french_bedroom_352_qqbn4b.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524685/products/pakistan_antique_fancy_white_vintage_bedroom_sets_bedroom_fu_pakistan_antique_fancy_white_vintage_bedroom_sets_bedroom_fu_440_yputnl.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524065/products/16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_159_5_dtiyoa.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524035/products/100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_3300_c8yngi.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523749/products/16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_159_5_ttrocs.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523719/products/100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_3300_svkiho.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523471/products/smart_home_display_cabinets_smart_home_showcase_easy_to_car_smart_home_display_cabinets_smart_home_showcase_easy_to_car_1261_q4iurq.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519613/products/100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_100_Hand-carving_Luxury_style_cloth_fabric_for_sofas_living_3300.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519588/products/16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_16_Pair_Shoe_Storage_Rack_Cabinet_Organizer_with_2_Flip_Draw_159_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519420/products/A302_factory_offer_high_quality_antique_Italian_luxury_sofas_A302_factory_offer_high_quality_antique_Italian_luxury_sofas_500_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519391/products/American_vintage_plumbing_clothing_store_cafe_studio_sofa_ch_American_vintage_plumbing_clothing_store_cafe_studio_sofa_ch_165.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519318/products/Best_price_of_high_quality_classic_executive_office_desk_fur_Best_price_of_high_quality_classic_executive_office_desk_fur_790_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519107/products/Factory_Selling_Green_Living_Room_Sofas_Fabric_Luxury_Modern_Factory_Selling_Green_Living_Room_Sofas_Fabric_Luxury_Modern_900.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519049/products/Foshan_factory_EUROPEAN_antique_style_living_room_sofas_top_Foshan_factory_EUROPEAN_antique_style_living_room_sofas_top_1735.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518512/products/Nordic_wooden_living_room_bedroom_sofa_vertical_lamp_high_qu_Nordic_wooden_living_room_bedroom_sofa_vertical_lamp_high_qu_86_25.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518162/products/smart_home_display_cabinets_smart_home_showcase_easy_to_car_smart_home_display_cabinets_smart_home_showcase_easy_to_car_1261.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524808/products/luxury_sofa_Hot_sell_home_household_modern_sectional_sofa_fa_luxury_sofa_Hot_sell_home_household_modern_sectional_sofa_fa_1626_3_oi4oyk.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519728/products/Wholesale_light_luxury_Genuine_leather_sofa_set_for_home_lea_Wholesale_light_luxury_Genuine_leather_sofa_set_for_home_lea_568_7_brmbkf.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519094/products/Factory_modern_On_Sales_Fancy_New_Model_7_Seater_couch_Leath_Factory_modern_On_Sales_Fancy_New_Model_7_Seater_couch_Leath_2418_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523653/products/2022_hot_sale_Modern_living_room_free_combination_sectional_2022_hot_sale_Modern_living_room_free_combination_sectional_778_7_dq4baw.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519502/products/2022_hot_sale_Modern_living_room_free_combination_sectional_2022_hot_sale_Modern_living_room_free_combination_sectional_778_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519039/products/French_fashion_high-end_bedroom_vintage_wood_royal_solid_woo_French_fashion_high-end_bedroom_vintage_wood_royal_solid_woo_1118.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518949/products/High_Quality_Cheap_Dining_Table_And_6_Chairs_Cheap_Round_Din_SHOES_APPAREL_ELECTRONICS_ACCESSORIES_JEWELRIES_WATCHES_FURN_2200.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781522608/products/Mother_and_Child_Nordic_Modern_Simple_Children_Bunk_Bed_for_Mother_and_Child_Nordic_Modern_Simple_Children_Bunk_Bed_for_1225.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519790/products/Upper_and_Lower_Double_Bunk_Solid_Wood_Mother_and_Child_Bed_Upper_and_Lower_Double_Bunk_Solid_Wood_Mother_and_Child_Bed_583_cmw4su.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518233/products/Upper_and_Lower_Double_Bunk_Solid_Wood_Mother_and_Child_Bed_Upper_and_Lower_Double_Bunk_Solid_Wood_Mother_and_Child_Bed_583.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519414/products/AMIRO_Makeup_Mirrors_Rechargeable_Battery_Smart_Sensor_AMIRO_AMIRO_Makeup_Mirrors_Rechargeable_Battery_Smart_Sensor_202_67.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524008/products/2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_69_61_nxmjav.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781523684/products/2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_69_61_b5pq8p.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519708/products/Wholesales_New_style_modern_light_luxury_table_lamp_living_r_Wholesales_New_style_modern_light_luxury_table_lamp_living_r_121_xbc6sq.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519560/products/2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_2021_popular_leds_lights_cobra_head_light_led_street_lamp_fo_69_61.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519048/products/Foshan_Supplier_High_Quality_Modern_Home_Couches_3_4_Seater_Foshan_Supplier_High_Quality_Modern_Home_Couches_3_4_Seater_2137_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518750/products/Luxury_ostrich_feather_tree_stand_LED_floor_lamp_for_home_li_Luxury_ostrich_feather_tree_stand_LED_floor_lamp_for_home_li_321_2.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518674/products/Modern_Led_Dandelion_Flower_Chandelier_Living_Room_Home_Deco_Modern_Led_Dandelion_Flower_Chandelier_Living_Room_Home_Deco_126_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518493/products/Office_hotel_home_decor_acrylic_floor_lamp_China_guzhen_whol_Office_hotel_home_decor_acrylic_floor_lamp_China_guzhen_whol_326_58.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518979/products/Hair_salon_mirror_Led_light_mirror_with_gold_frame_lighted_v_Hair_salon_mirror_Led_light_mirror_with_gold_frame_lighted_v_137_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518953/products/High_Quality_Auto_Parts_For_VW_HEAD_LIGHTS_AMAROK_HEAD_LAMP_High_Quality_Auto_Parts_For_VW_HEAD_LIGHTS_AMAROK_HEAD_LAMP_208.png",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524316/products/Italian_creative_modern_white_shell_piece_chandelier_LED_pen_Italian_creative_modern_white_shell_piece_chandelier_LED_pen_207_9_hitq2r.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781524152/products/Luxury_golden_color_popular_table_lamp_for_Hotel_Villa_lamp_Luxury_golden_color_popular_table_lamp_for_Hotel_Villa_lamp_151_8_nvzxqj.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519132/products/European_luxury_high-end_crystal_metal_decorative_table_lamp_European_luxury_high-end_crystal_metal_decorative_table_lamp_117_37.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518852/products/Italian_creative_modern_white_shell_piece_chandelier_LED_pen_Italian_creative_modern_white_shell_piece_chandelier_LED_pen_207_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518754/products/Luxury_golden_color_popular_table_lamp_for_Hotel_Villa_lamp_Luxury_golden_color_popular_table_lamp_for_Hotel_Villa_lamp_151_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518709/products/Mean_Well_DALI_LED_lighting_circle_chandelier_pendant_lamp_M_Mean_Well_DALI_LED_lighting_circle_chandelier_pendant_lamp_117_7.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518428/products/Postmodern_Metal_Wrought_Iron_Bedside_Table_Lamp_Personality_Postmodern_Metal_Wrought_Iron_Bedside_Table_Lamp_Personality_97_9.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519770/products/Wheel_light_weight_Chair_Manufacturer_Manual_FoldableFolding_Wheel_light_weight_Chair_Manufacturer_Manual_FoldableFolding_192_5_dwnx6g.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519392/products/Amazon_Hot_Selling_Wooden_baby_high_chair_multi-functional_c_Amazon_Hot_Selling_Wooden_baby_high_chair_multi-functional_c_121.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781519163/products/Doorwin_Factory_Directly_Supply_Australia_stand_solid_wood_w_Doorwin_Factory_Directly_Supply_Australia_stand_solid_wood_w_195_8.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518907/products/Hot_Sale_2022_Prostrate_Pad_Used_on_Special_Spine_Bed_Hot_Sa_Hot_Sale_2022_Prostrate_Pad_Used_on_Special_Spine_Bed_669_5.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518756/products/Luxury_and_elegant_design_ebony_wood_living_room_high_qualit_Luxury_and_elegant_design_ebony_wood_living_room_high_qualit_1199_59.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518523/products/Newly_Designed_Nordic_Modern_Standing_Bedroom_Bedside_Decor_Newly_Designed_Nordic_Modern_Standing_Bedroom_Bedside_Decor_114_88.jpg",
  "https://res.cloudinary.com/zyrwqzpm/image/upload/v1781518215/products/Wheel_light_weight_Chair_Manufacturer_Manual_FoldableFolding_Wheel_light_weight_Chair_Manufacturer_Manual_FoldableFolding_192_5.jpg"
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
              <div className="shoes-kicker">FURNITURE</div>
              <h1 className="shoes-hero-title">Authentic furniture from the best brands.</h1>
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
