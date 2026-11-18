export function moveZeros(items) {
    
    const zeros = [];
    const nonZeros = [];

    items.forEach(element => {
        if(element === 0) {
            zeros.push(element);
        } else {
            nonZeros.push(element);
        }
    });

    return [...nonZeros, ...zeros];
}