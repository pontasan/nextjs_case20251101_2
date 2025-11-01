import v8 from 'v8'

export async function GET(request: Request) {
    v8.setFlagsFromString('--trace_gc')

    v8.writeHeapSnapshot('./before.heapsnapshot')
    for (let i = 0; i < 100000; i++) {
        await testFunc()
    }
    v8.writeHeapSnapshot('./after.heapsnapshot')

    return Response.json({})
}

async function testFunc() {
    // NOP
}