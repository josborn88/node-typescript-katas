export function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        const matchingIndex = seen.get(complement);

        if (matchingIndex !== undefined) {
            return [matchingIndex, i];
        }

        seen.set(nums[i], i);
    }

    throw new Error('No 2 indexes total the target');
}