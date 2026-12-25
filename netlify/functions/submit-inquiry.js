
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    }
);

exports.handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method not allowed" })
        };
    }

    try {
        const data = JSON.parse(event.body || "{}");

        const fullName = String(data.fullName || "").trim();
        const phone = String(data.phone || "").trim();

        if (!fullName || !phone) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: "Name and phone number are required."
                })
            };
        }

        const inquiry = {
            full_name: fullName,
            phone,
            email: data.email || null,
            venue: data.venue || null,
            event_dates: data.eventDates || null,
            guest_count: data.guestCount
                ? Number(data.guestCount)
                : null,
            services: Array.isArray(data.services)
                ? data.services
                : [],
            parallel_events: Boolean(data.parallelEvents),
            message: data.message || null
        };

        if (
            inquiry.guest_count !== null &&
            (!Number.isInteger(inquiry.guest_count) ||
             inquiry.guest_count < 0)
        ) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: "Invalid guest count."
                })
            };
        }

        const { error } = await supabase
            .from("inquiries")
            .insert([inquiry]);

        if (error) {
            console.error("Supabase insert failed:", error.message);

            return {
                statusCode: 500,
                body: JSON.stringify({
                    error: "Unable to save your inquiry."
                })
            };
        }

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                success: true,
                message: "Your inquiry has been received."
            })
        };

    } catch (error) {
        console.error("Inquiry function error:", error);

        return {
            statusCode: 400,
            body: JSON.stringify({
                error: "Invalid request."
            })
        };
    }
};
