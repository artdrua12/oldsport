
export async function useFetch(url) {
    try {
        const response = await fetch(url);
        const fetchData = await response.json();
        return fetchData
    } catch {
        return "Error response";
    }
}




