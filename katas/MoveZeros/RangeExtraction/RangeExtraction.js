export function solution(list) {
    const result = [];
    let index = 0;

    while (index < list.length) {
        const start = index;
        while (index + 1 < list.length && list[index + 1] === list[index] + 1) {
            index++;
        }

        if (index - start >= 2) {
            result.push(`${list[start]}-${list[index]}`);
        } else {
            result.push(list.slice(start, index + 1).join(','));
        }

        index++;
    }

    return result.join(',');
}