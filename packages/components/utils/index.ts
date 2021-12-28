export const compose = (...fn: Function[]) => {
    return fn.reduce((a, b) => (...args: any) => a(b(...args)))
}