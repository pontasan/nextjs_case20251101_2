const v8 = require('node:v8')
v8.setFlagsFromString('--trace_gc')

async function testFunc() {
    // NOP
}

(async () => {
    for (; ;) {
        await testFunc()
    }
})()
