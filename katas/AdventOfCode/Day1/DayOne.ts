export function dayOne(input: number[], getSmallest: boolean): number {

    const valueCounts :Map<number, number> = new Map();

    input.forEach(element => {
        if (valueCounts.has(element)) {
            const count :number = valueCounts.get(element)!;
            valueCounts.set(element, count + 1);
            return;
        }

        valueCounts.set(element, 1);        
    });

    const valuesArray :[number, number][] = Array.from(valueCounts).sort((a, b) => (a[1] > b[1] ? -1 :1));

    if (getSmallest) {
        const reversedArray :[number, number][] = valuesArray.reverse();
        return reversedArray[0][0] * reversedArray[1][0] * reversedArray[2][0];    
    }
    return valuesArray[0][0] * valuesArray[1][0] * valuesArray[2][0];
}
