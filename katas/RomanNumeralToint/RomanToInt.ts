export function romanToInt(s: string): number {

    const romanNumeralMap: Map<string, number> = new Map<string, number>([
        ['i', 1],
        ['v', 5],
        ['x', 10],
        ['l', 50],
        ['c', 100],
        ['d', 500],
        ['m', 1000],
    ]);

    const symbols: string[] = [...s.toLowerCase()];

    let finalValue :number = 0;
    
    symbols.forEach((element, index) => {
        const numeral :string = element;
        const nextNumeral :string|undefined = symbols[index+1];

        const value = romanNumeralMap.get(numeral);
        const nextValue = romanNumeralMap.get(nextNumeral);

        if (value === undefined) {
            throw new Error(`invalid input of symbol ${element}.`);
        }

       if (nextValue !== undefined && value < nextValue) {
            finalValue -= value;
        } else {
            finalValue += value;
        }
    });

    return finalValue; 
};
