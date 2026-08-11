/**
 * SpeedyGo product-journey screen order.
 *
 * Edit this file to control client sidebar / Prev / Next / Restart Flow order.
 * Matching uses the screen folder name (basename of the HTML parent directory).
 *
 * Fields:
 *   match        — folder name (exact)
 *   displayName  — client-facing label
 *   flowGroup    — journey section id
 *   flowGroupOrder — section rank
 *   screenOrder  — rank within section
 *   locale       — optional (fr | ar) for localized twins
 */

export const FLOW_GROUPS = {
  customer: {
    "01-entry": "Entry / Authentication",
    "02-home": "Home / Discovery",
    "03-merchant": "Merchant Discovery",
    "04-product": "Product Flow",
    "05-cart": "Cart / Checkout",
    "06-confirmation": "Order Confirmation",
    "07-tracking": "Active Order / Tracking",
    "08-post-order": "Post-Order",
    "09-history": "Order History",
    "10-saved": "Saved User Data",
    "11-notifications": "Notifications",
    "12-profile": "Profile / Account",
  },
  merchant: {
    "01-entry": "Entry / Authentication",
    "02-home": "Home / Dashboard",
    "03-incoming": "Incoming Orders",
    "04-processing": "Active Order Processing",
    "05-orders": "Orders",
    "06-catalogue": "Catalogue Home",
    "07-category": "Category Management",
    "08-product": "Product Management",
    "09-hours": "Store Availability / Hours",
    "10-reports": "Reports",
    "11-store": "Store Profile",
    "12-settings": "Settings / Account",
  },
  driver: {
    "01-entry": "Entry / Session",
    "02-registration": "Driver Registration",
    "03-home": "Driver Home",
    "04-incoming": "Incoming Delivery",
    "05-nav-merchant": "Navigation to Merchant",
    "06-pickup": "Merchant Pickup",
    "07-nav-customer": "Navigation to Customer",
    "08-handoff": "Delivery Handoff",
    "09-success": "Successful Delivery",
    "10-problems": "Delivery Problems",
    "11-history": "History",
    "12-finance": "Finance",
    "13-ratings": "Ratings",
    "14-profile": "Profile",
    "15-settings": "Settings / Support",
  },
};

/** @type {Record<string, Array<{match:string, displayName:string, flowGroup:string, flowGroupOrder:number, screenOrder:number, locale?:string}>>} */
export const SCREEN_ORDER = {
  customer: [
    // 01 — ENTRY / AUTHENTICATION
    { match: "splash_speedygo", displayName: "Splash", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 1 },
    { match: "bienvenue_speedygo", displayName: "Onboarding", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 2 },
    { match: "s_lection_de_la_langue_speedygo_c_002", displayName: "Language Selection", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 3 },
    { match: "num_ro_de_t_l_phone_speedygo", displayName: "Login / Phone", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 4 },
    { match: "v_rification_otp_speedygo", displayName: "OTP Verification", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 5 },
    { match: "notifications_speedygo", displayName: "Permissions", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 6 },
    { match: "permission_de_localisation_speedygo", displayName: "Location Permission", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 7 },
    { match: "confirmation_de_l_emplacement_speedygo", displayName: "Confirm Location", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 8 },
    { match: "r_cup_ration_de_session_speedygo", displayName: "Session Restored", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 9 },

    // 02 — HOME / DISCOVERY
    { match: "accueil_speedygo", displayName: "Home", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 1 },
    { match: "s_lection_de_l_adresse_speedygo", displayName: "Location Selection", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 2 },
    { match: "recherche_speedygo", displayName: "Search", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 3 },
    { match: "r_sultats_de_recherche_speedygo", displayName: "Search Results", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 4 },
    { match: "toutes_les_cat_gories_speedygo_c_012", displayName: "Categories", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 5 },
    { match: "restaurants_speedygo", displayName: "Merchant Listing", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 6 },
    { match: "promotions_speedygo", displayName: "Promotions", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 7 },
    { match: "favoris_speedygo", displayName: "Favorites", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 8 },

    // 03 — MERCHANT DISCOVERY
    { match: "d_tails_du_marchand_speedygo", displayName: "Merchant Details", flowGroup: "03-merchant", flowGroupOrder: 3, screenOrder: 1 },
    { match: "menu_speedygo", displayName: "Merchant Menu", flowGroup: "03-merchant", flowGroupOrder: 3, screenOrder: 2 },
    { match: "infos_sur_le_marchand_speedygo", displayName: "Merchant Information", flowGroup: "03-merchant", flowGroupOrder: 3, screenOrder: 3 },

    // 04 — PRODUCT FLOW
    { match: "d_tails_du_produit_speedygo", displayName: "Product Details", flowGroup: "04-product", flowGroupOrder: 4, screenOrder: 1 },
    { match: "configuration_du_produit_speedygo", displayName: "Product Configuration", flowGroup: "04-product", flowGroupOrder: 4, screenOrder: 2 },

    // 05 — CART / CHECKOUT
    { match: "panier_speedygo_c_025", displayName: "Cart", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 1 },
    { match: "instructions_sp_ciales_speedygo", displayName: "Special Instructions", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 2 },
    { match: "instructions_de_livraison_speedygo", displayName: "Delivery Instructions", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 3 },
    { match: "ajouter_ou_modifier_une_adresse_speedygo", displayName: "Add / Edit Address", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 4 },
    { match: "mode_de_paiement_speedygo", displayName: "Payment Method", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 5 },
    { match: "paiement_speedygo", displayName: "Payment", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 6 },
    { match: "redirection_vers_le_paiement_speedygo", displayName: "Secure Payment Redirect", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 7 },
    { match: "r_vision_de_la_commande_speedygo", displayName: "Order Review", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 8 },
    { match: "soumission_de_la_commande_speedygo", displayName: "Place Order", flowGroup: "05-cart", flowGroupOrder: 5, screenOrder: 9 },

    // 06 — ORDER CONFIRMATION
    { match: "confirmation_de_commande_speedygo", displayName: "Order Confirmation", flowGroup: "06-confirmation", flowGroupOrder: 6, screenOrder: 1 },
    { match: "attente_de_confirmation_speedygo", displayName: "Waiting for Confirmation", flowGroup: "06-confirmation", flowGroupOrder: 6, screenOrder: 2 },
    { match: "re_u_speedygo", displayName: "Receipt", flowGroup: "06-confirmation", flowGroupOrder: 6, screenOrder: 3 },

    // 07 — ACTIVE ORDER / TRACKING
    { match: "suivi_de_commande_speedygo", displayName: "Order Tracking", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 1 },
    { match: "d_tails_de_l_tat_speedygo", displayName: "Order Status Details", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 2 },
    { match: "recherche_de_livreur_speedygo", displayName: "Searching for Driver", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 3 },
    { match: "suivi_de_livraison_speedygo", displayName: "Live Delivery Tracking", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 4 },
    { match: "livreur_proximit_speedygo", displayName: "Driver Approaching", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 5 },
    { match: "code_de_livraison_speedygo", displayName: "Delivery Code", flowGroup: "07-tracking", flowGroupOrder: 7, screenOrder: 6 },

    // 08 — POST-ORDER
    { match: "commande_termin_e_speedygo", displayName: "Delivery Completed", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 1 },
    { match: "noter_la_commande_speedygo", displayName: "Rate Order", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 2 },
    { match: "avis_speedygo", displayName: "Reviews", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 3 },
    { match: "r_diger_un_avis_speedygo", displayName: "Write Review", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 4 },
    { match: "signaler_un_probl_me_speedygo", displayName: "Report a Problem", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 5 },
    { match: "annuler_la_commande_speedygo", displayName: "Cancel Order", flowGroup: "08-post-order", flowGroupOrder: 8, screenOrder: 6 },

    // 09 — ORDER HISTORY
    { match: "historique_des_commandes_speedygo", displayName: "Order History", flowGroup: "09-history", flowGroupOrder: 9, screenOrder: 1 },
    { match: "d_tails_de_la_commande_speedygo", displayName: "Order Details", flowGroup: "09-history", flowGroupOrder: 9, screenOrder: 2 },

    // 10 — SAVED USER DATA
    { match: "adresses_enregistr_es_speedygo", displayName: "Saved Addresses", flowGroup: "10-saved", flowGroupOrder: 10, screenOrder: 1 },

    // 11 — NOTIFICATIONS
    { match: "param_tres_des_notifications_speedygo", displayName: "Notification Settings", flowGroup: "11-notifications", flowGroupOrder: 11, screenOrder: 1 },

    // 12 — PROFILE / ACCOUNT
    { match: "profil_speedygo_1", displayName: "Profile", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 1 },
    { match: "profil_speedygo_2", displayName: "Personal Information", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 2 },
    { match: "param_tres_de_la_langue_speedygo", displayName: "Language Settings", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 3 },
    { match: "s_curit_et_sessions_actives_speedygo", displayName: "Security & Sessions", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 4 },
    { match: "d_tails_du_ticket_support_speedygo", displayName: "Support Ticket", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 5 },
    { match: "l_gal_et_confidentialit_speedygo", displayName: "Legal & Privacy", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 6 },
    { match: "suppression_du_compte_speedygo", displayName: "Delete Account", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 7 },
    { match: "d_connexion_speedygo", displayName: "Logout", flowGroup: "12-profile", flowGroupOrder: 12, screenOrder: 8 },
  ],

  merchant: [
    // 01 — ENTRY / AUTHENTICATION
    { match: "premium_splash_and_session_routing_french", displayName: "Splash", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 1 },
    { match: "merchant_onboarding_manage_business_unified", displayName: "Onboarding — Manage Business", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 2 },
    { match: "merchant_onboarding_receive_orders_unified", displayName: "Onboarding — Receive Orders", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 3 },
    { match: "merchant_onboarding_manage_preparation_unified", displayName: "Onboarding — Preparation", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 4 },
    { match: "merchant_phone_login_french", displayName: "Login", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 5 },
    { match: "merchant_otp_verification_french", displayName: "OTP Verification", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 6 },
    { match: "merchant_registration_french", displayName: "Registration", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 7 },
    { match: "business_document_upload_french", displayName: "Document Upload", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 8 },
    { match: "merchant_verification_review_french", displayName: "Verification Review", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 9 },
    { match: "merchant_verification_pending_french", displayName: "Verification Pending", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 10 },
    { match: "merchant_verification_rejected_french", displayName: "Verification Rejected", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 11 },
    { match: "merchant_verification_resubmission_french", displayName: "Verification Corrections", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 12 },
    { match: "merchant_verification_approved_french", displayName: "Verification Approved", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 13 },

    // 02 — HOME / DASHBOARD
    { match: "merchant_operational_dashboard_french", displayName: "Dashboard", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 1 },
    { match: "daily_summary_french", displayName: "Daily Summary", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 2 },
    { match: "store_availability_control_french", displayName: "Store Open / Closed", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 3 },
    { match: "merchant_notification_center_french", displayName: "Notifications", flowGroup: "02-home", flowGroupOrder: 2, screenOrder: 4 },

    // 03 — INCOMING ORDERS
    { match: "incoming_order_alert_french", displayName: "New Order Alert", flowGroup: "03-incoming", flowGroupOrder: 3, screenOrder: 1 },
    { match: "incoming_order_details_french", displayName: "Incoming Order Details", flowGroup: "03-incoming", flowGroupOrder: 3, screenOrder: 2 },
    { match: "accept_order_and_preparation_time_french", displayName: "Accept Order / Prep Time", flowGroup: "03-incoming", flowGroupOrder: 3, screenOrder: 3 },
    { match: "cancelled_order_french", displayName: "Cancelled Order", flowGroup: "03-incoming", flowGroupOrder: 3, screenOrder: 4 },

    // 04 — ACTIVE ORDER PROCESSING
    { match: "commande_en_pr_paration_tat_initial", displayName: "Preparing Order — Start", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 1 },
    { match: "commande_en_pr_paration_en_cours", displayName: "Preparing Order — In Progress", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 2 },
    { match: "update_preparation_time_french", displayName: "Update Preparation Time", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 3 },
    { match: "delayed_order_french", displayName: "Delayed Order", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 4 },
    { match: "mark_order_ready_french", displayName: "Mark Order Ready", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 5 },
    { match: "waiting_for_driver_french", displayName: "Waiting for Driver", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 6 },
    { match: "driver_assigned_call_action_at_bottom", displayName: "Driver Assigned", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 7 },
    { match: "driver_arrived_secure_handoff_final_ux", displayName: "Driver Arrived / Handoff", flowGroup: "04-processing", flowGroupOrder: 4, screenOrder: 8 },

    // 05 — ORDERS
    { match: "active_orders_list_french", displayName: "Active Orders", flowGroup: "05-orders", flowGroupOrder: 5, screenOrder: 1 },
    { match: "merchant_order_history_unified", displayName: "Order History", flowGroup: "05-orders", flowGroupOrder: 5, screenOrder: 2 },
    { match: "d_tails_de_la_commande_standardis", displayName: "Order Details", flowGroup: "05-orders", flowGroupOrder: 5, screenOrder: 3 },
    { match: "signaler_un_probl_me_standardis", displayName: "Order Support", flowGroup: "05-orders", flowGroupOrder: 5, screenOrder: 4 },

    // 06 — CATALOGUE HOME
    { match: "liste_des_produits_standardis_e", displayName: "Product List", flowGroup: "06-catalogue", flowGroupOrder: 6, screenOrder: 1 },
    { match: "liste_des_cat_gories_standardis_e", displayName: "Category List", flowGroup: "06-catalogue", flowGroupOrder: 6, screenOrder: 2 },
    { match: "product_search_and_filters_french", displayName: "Product Search & Filters", flowGroup: "06-catalogue", flowGroupOrder: 6, screenOrder: 3 },

    // 07 — CATEGORY MANAGEMENT
    { match: "d_tails_de_la_cat_gorie_standardis", displayName: "Category Details", flowGroup: "07-category", flowGroupOrder: 7, screenOrder: 1 },
    { match: "modifier_la_cat_gorie_standardis", displayName: "Add / Edit Category", flowGroup: "07-category", flowGroupOrder: 7, screenOrder: 2 },
    { match: "reorder_categories_french", displayName: "Reorder Categories", flowGroup: "07-category", flowGroupOrder: 7, screenOrder: 3 },

    // 08 — PRODUCT MANAGEMENT
    { match: "d_tails_du_produit_standardis", displayName: "Product Details", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 1 },
    { match: "ajouter_un_produit_standardis", displayName: "Add Product — FR", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 2, locale: "fr" },
    { match: "stitch_speedygo_merchant_mobile_app", displayName: "Add Product — AR", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 3, locale: "ar" },
    { match: "modifier_le_produit_standardis_image_corrig_e", displayName: "Edit Product", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 4 },
    { match: "product_image_upload_and_crop_french", displayName: "Product Image", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 5 },
    { match: "required_variants_french", displayName: "Required Variants", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 6 },
    { match: "optional_extras_french", displayName: "Optional Extras", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 7 },
    { match: "selling_units_french", displayName: "Selling Units", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 8 },
    { match: "product_availability_french", displayName: "Product Availability", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 9 },
    { match: "bulk_availability_french", displayName: "Bulk Availability", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 10 },
    { match: "duplicate_product_french", displayName: "Duplicate Product", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 11 },
    { match: "delete_product_logic_fixed", displayName: "Delete Product", flowGroup: "08-product", flowGroupOrder: 8, screenOrder: 12 },

    // 09 — STORE AVAILABILITY / HOURS
    { match: "horaires_d_ouverture_pur", displayName: "Opening Hours", flowGroup: "09-hours", flowGroupOrder: 9, screenOrder: 1 },
    { match: "horaires_exceptionnels_format_24h", displayName: "Exceptional Hours", flowGroup: "09-hours", flowGroupOrder: 9, screenOrder: 2 },
    { match: "temporary_closure_french", displayName: "Temporary Closure", flowGroup: "09-hours", flowGroupOrder: 9, screenOrder: 3 },

    // 10 — REPORTS
    { match: "merchant_reports_overview_french", displayName: "Reports Overview", flowGroup: "10-reports", flowGroupOrder: 10, screenOrder: 1 },
    { match: "sales_summary_french", displayName: "Sales Summary", flowGroup: "10-reports", flowGroupOrder: 10, screenOrder: 2 },
    { match: "popular_products_french", displayName: "Popular Products", flowGroup: "10-reports", flowGroupOrder: 10, screenOrder: 3 },

    // 11 — STORE PROFILE
    { match: "store_profile_french", displayName: "Store Profile", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 1 },
    { match: "merchant_information_french", displayName: "Merchant Information", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 2 },
    { match: "store_information_french", displayName: "Store Information", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 3 },
    { match: "store_contact_and_address_french", displayName: "Store Contact & Address", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 4 },
    { match: "store_address_french", displayName: "Store Address", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 5 },
    { match: "store_map_location_french", displayName: "Store Map Location", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 6 },
    { match: "store_logo_and_cover_french", displayName: "Store Logo & Cover", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 7 },
    { match: "store_category_selection_french", displayName: "Store Category", flowGroup: "11-store", flowGroupOrder: 11, screenOrder: 8 },

    // 12 — SETTINGS / ACCOUNT
    { match: "merchant_settings_french", displayName: "Settings", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 1 },
    { match: "order_notification_settings_french", displayName: "Order Notification Settings", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 2 },
    { match: "merchant_language_french", displayName: "Language", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 3 },
    { match: "staff_and_account_access_french", displayName: "Staff & Account Access", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 4 },
    { match: "merchant_support_french", displayName: "Support", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 5 },
    { match: "merchant_logout_french", displayName: "Logout", flowGroup: "12-settings", flowGroupOrder: 12, screenOrder: 6 },
  ],

  driver: [
    // 01 — ENTRY / SESSION
    { match: "splash_and_session_routing", displayName: "Splash / Session Routing", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 1 },
    { match: "connexion_chauffeur_t_l_phone", displayName: "Login / Phone", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 2 },
    { match: "v_rification_otp_chauffeur", displayName: "OTP Verification", flowGroup: "01-entry", flowGroupOrder: 1, screenOrder: 3 },

    // 02 — DRIVER REGISTRATION
    { match: "inscription_chauffeur", displayName: "Driver Registration", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 1 },
    { match: "t_l_chargement_pi_ce_d_identit", displayName: "Identity Document", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 2 },
    { match: "t_l_chargement_permis_de_conduire", displayName: "Driving Licence", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 3 },
    { match: "informations_du_v_hicule_1", displayName: "Vehicle Information — 1", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 4 },
    { match: "informations_du_v_hicule_2", displayName: "Vehicle Information — 2", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 5 },
    { match: "r_vision_de_la_v_rification", displayName: "Verification Review", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 6 },
    { match: "v_rification_en_attente", displayName: "Verification Pending", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 7 },
    { match: "soumission_des_corrections_optimis_e", displayName: "Submit Corrections", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 8 },
    { match: "v_rification_approuv_e", displayName: "Verification Approved", flowGroup: "02-registration", flowGroupOrder: 2, screenOrder: 9 },

    // 03 — DRIVER HOME
    { match: "accueil_hors_ligne", displayName: "Home — Offline", flowGroup: "03-home", flowGroupOrder: 3, screenOrder: 1 },
    { match: "accueil_en_ligne", displayName: "Home — Online", flowGroup: "03-home", flowGroupOrder: 3, screenOrder: 2 },
    { match: "notifications_chauffeur", displayName: "Notifications", flowGroup: "03-home", flowGroupOrder: 3, screenOrder: 3 },

    // 04 — INCOMING DELIVERY
    { match: "d_tails_de_la_course_00_45_privacy", displayName: "Incoming Assignment", flowGroup: "04-incoming", flowGroupOrder: 4, screenOrder: 1 },

    // 05 — NAVIGATION TO MERCHANT
    { match: "navigation_vers_le_marchand", displayName: "Navigation to Merchant", flowGroup: "05-nav-merchant", flowGroupOrder: 5, screenOrder: 1 },
    { match: "contact_marchand", displayName: "Contact Merchant", flowGroup: "05-nav-merchant", flowGroupOrder: 5, screenOrder: 2 },

    // 06 — MERCHANT PICKUP
    { match: "en_attente_de_pr_paration", displayName: "Waiting for Preparation", flowGroup: "06-pickup", flowGroupOrder: 6, screenOrder: 1 },
    { match: "arriv_chez_le_marchand", displayName: "Arrived at Merchant", flowGroup: "06-pickup", flowGroupOrder: 6, screenOrder: 2 },
    { match: "confirmation_du_retrait_pin_s_curis", displayName: "Pickup Confirmation / PIN", flowGroup: "06-pickup", flowGroupOrder: 6, screenOrder: 3 },

    // 07 — NAVIGATION TO CUSTOMER
    { match: "navigation_vers_le_client", displayName: "Navigation to Customer", flowGroup: "07-nav-customer", flowGroupOrder: 7, screenOrder: 1 },
    { match: "contact_client", displayName: "Contact Customer", flowGroup: "07-nav-customer", flowGroupOrder: 7, screenOrder: 2 },
    { match: "chauffeur_proximit", displayName: "Driver Nearby", flowGroup: "07-nav-customer", flowGroupOrder: 7, screenOrder: 3 },

    // 08 — DELIVERY HANDOFF
    { match: "validation_du_code_de_livraison", displayName: "Delivery Code / PIN", flowGroup: "08-handoff", flowGroupOrder: 8, screenOrder: 1 },

    // 09 — SUCCESSFUL DELIVERY
    { match: "livraison_termin_e", displayName: "Delivery Completed", flowGroup: "09-success", flowGroupOrder: 9, screenOrder: 1 },

    // 10 — DELIVERY PROBLEMS
    { match: "signalement_de_probl_me_de_livraison", displayName: "Report Problem", flowGroup: "10-problems", flowGroupOrder: 10, screenOrder: 1 },
    { match: "chec_de_livraison", displayName: "Delivery Failure", flowGroup: "10-problems", flowGroupOrder: 10, screenOrder: 2 },

    // 11 — HISTORY
    { match: "historique_des_livraisons", displayName: "Delivery History", flowGroup: "11-history", flowGroupOrder: 11, screenOrder: 1 },
    { match: "d_tails_de_livraison_historique", displayName: "Delivery Details", flowGroup: "11-history", flowGroupOrder: 11, screenOrder: 2 },

    // 12 — FINANCE
    { match: "gains_et_totaux_op_rationnels", displayName: "Driver Earnings", flowGroup: "12-finance", flowGroupOrder: 12, screenOrder: 1 },
    { match: "r_conciliation_de_caisse", displayName: "Cash Reconciliation", flowGroup: "12-finance", flowGroupOrder: 12, screenOrder: 2 },

    // 13 — RATINGS
    { match: "notes_et_commentaires_du_chauffeur", displayName: "Driver Ratings", flowGroup: "13-ratings", flowGroupOrder: 13, screenOrder: 1 },

    // 14 — PROFILE
    { match: "profil_du_chauffeur", displayName: "Driver Profile", flowGroup: "14-profile", flowGroupOrder: 14, screenOrder: 1 },
    { match: "mes_documents_chauffeur", displayName: "Documents", flowGroup: "14-profile", flowGroupOrder: 14, screenOrder: 2 },

    // 15 — SETTINGS / SUPPORT
    { match: "param_tres_du_chauffeur", displayName: "Driver Settings", flowGroup: "15-settings", flowGroupOrder: 15, screenOrder: 1 },
    { match: "param_tres_de_langue_et_notifications", displayName: "Language & Notifications", flowGroup: "15-settings", flowGroupOrder: 15, screenOrder: 2 },
    { match: "aide_support", displayName: "Help & Support", flowGroup: "15-settings", flowGroupOrder: 15, screenOrder: 3 },
    { match: "support_ticket_detail", displayName: "Support Ticket Detail", flowGroup: "15-settings", flowGroupOrder: 15, screenOrder: 4 },
    { match: "d_connexion_confirmation", displayName: "Logout Confirmation", flowGroup: "15-settings", flowGroupOrder: 15, screenOrder: 5 },
  ],
};

/**
 * Obsolete duplicates excluded from client navigation.
 * Source files are preserved on disk.
 */
export const OBSOLETE_DUPLICATES = {
  customer: [
    {
      match: "s_lecteur_d_adresse_speedygo_reference",
      reason:
        "Older / simpler Address Selector reference. Prefer s_lection_de_l_adresse_speedygo (fuller delivery address selection).",
      prefer: "s_lection_de_l_adresse_speedygo",
    },
  ],
  merchant: [
    {
      match: "liste_des_produits_menu_ouvert",
      reason:
        "Non-standardized catalogue variant with the same purpose as liste_des_produits_standardis_e. Prefer the standardized product list.",
      prefer: "liste_des_produits_standardis_e",
    },
    {
      match: "preparing_order_french_1",
      reason:
        "Duplicate of commande_en_pr_paration_tat_initial (Preparing Order — Start). Prefer the standardized initial preparation screen.",
      prefer: "commande_en_pr_paration_tat_initial",
    },
    {
      match: "preparing_order_french_2",
      reason:
        "Duplicate of commande_en_pr_paration_en_cours (Preparing Order — In Progress). Prefer the standardized in-progress screen.",
      prefer: "commande_en_pr_paration_en_cours",
    },
    {
      match: "mise_jour_du_temps_de_pr_paration",
      reason:
        "Near-identical Update Preparation Time screen. Prefer update_preparation_time_french.",
      prefer: "update_preparation_time_french",
    },
    {
      match: "driver_arrived_french",
      reason:
        "Earlier Driver Arrived screen. Prefer driver_arrived_secure_handoff_final_ux (final handoff UX).",
      prefer: "driver_arrived_secure_handoff_final_ux",
    },
  ],
  driver: [],
};
