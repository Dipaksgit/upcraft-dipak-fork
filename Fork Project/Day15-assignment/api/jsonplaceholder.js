const api = "https://jsonplaceholder.typicode.com/todos";

export async function getTodos() {
    try {
        const response = await fetch(api);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}
async function allApiCalls() {

    const $api1Data = await getTodos();
    const $api2Data = await getTodos();
    const $api3Data = await getTodos();
    const $api4Data = await getTodos();
    const $api5Data = await getTodos();

    const resolvedPromises = await Promise.all([
        $api1Data,
        $api2Data,
        $api3Data,
        $api4Data,
        $api5Data,
    ]);

    console.log(resolvedPromises);
}

allApiCalls();