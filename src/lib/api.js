export const STRAPI_URL =   
    process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
export const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

export const fetchAPI = async (path) => {
    const requestUrl = `${STRAPI_URL}/api${path}`;
    const response = await fetch(requestUrl, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
    });

    const data = await response.json();
    return data;
};
