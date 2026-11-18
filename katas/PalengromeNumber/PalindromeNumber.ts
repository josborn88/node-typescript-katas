export function isPalindrome(x: number): boolean {
    
    const xAsString = x.toString();
    const xStringReveresed = xAsString.split('').reverse().join('');

    return xAsString === xStringReveresed;
};