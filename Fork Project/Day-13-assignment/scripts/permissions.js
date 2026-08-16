export async function checkPermission(name) {

    try {

        const result = await navigator.permissions.query({
            name
        });

        return result.state;

    } catch (error) {

        return "Not supported";
    }
}