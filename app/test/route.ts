import v8 from 'v8'

export async function GET(request: Request) {
    v8.setFlagsFromString('--trace_gc')

    for (; ;) {
        await testFunc()
    }

    return Response.json({})
}

async function testFunc() {
    // NOP
}