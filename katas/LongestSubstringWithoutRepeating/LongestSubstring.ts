export function lengthOfLongestSubstring(s: string): number {
    const characters = [...s];
    const window = new Set<string>();
    let left = 0;
    let longest = 0;

    for (let right = 0; right < characters.length; right++) {
        const character = characters[right];

        while (window.has(character)) {
            window.delete(characters[left]);
            left++;
        }

        window.add(character);
        longest = Math.max(longest, right - left + 1);
    }

    return longest;
}