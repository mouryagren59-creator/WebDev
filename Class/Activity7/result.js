export function getMarks() {
    return new Promise((resolve,reject) =>
    {
        setTimeout(() => {
            resolve([80,75,90,60,85]);
        }, 2000);
    });
}