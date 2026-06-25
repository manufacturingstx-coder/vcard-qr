// Supabase Configuration
const SUPABASE_URL = 'https://iskbpgirwfzvhmwaopvr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_xyYYwDNmVRYMMgelZdbP2Q_jr_2mT6F';

// Initialize Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Get base URL for contact pages
function getBaseUrl() {
    const url = window.location.href;
    // Remove the filename from the URL
    return url.substring(0, url.lastIndexOf('/') + 1);
}

// Export for use in other scripts
window.supabaseClient = supabaseClient;
window.getBaseUrl = getBaseUrl;
