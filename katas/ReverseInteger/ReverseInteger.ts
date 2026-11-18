export function reverse(x: number): number {
    const isNegative = x < 0;
    let remaining = Math.abs(x);
    let reversed = 0;
    const limit = isNegative ? 2 ** 31 : 2 ** 31 - 1;

    while (remaining > 0) {
        const digit = remaining % 10;
        remaining = Math.trunc(remaining / 10);

        if (reversed > Math.floor((limit - digit) / 10)) {
            return 0;
        }

        reversed = reversed * 10 + digit;
    }

    return isNegative ? -reversed : reversed;
}