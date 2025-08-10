
const day08_01 = (input) => {
    let map = input.trim().split('\n').map(x => x.trim())
    let dirs = map.shift().split('')
    map.shift()
    map = new Map(map.map(x => x.replace('=',',').replace(/[ \(\)]/g, '').split(',')).map(x => [x[0], [x[1],x[2]]]))
    let steps = 0
    let current = 'AAA'
    while (current != 'ZZZ') {
        dir = dirs[steps % dirs.length]
        if (dir == 'L') {
            current = map.get(current)[0]
        }
        else {
            current = map.get(current)[1]
        }
        steps++
    }
    return steps
}

const day08_02 = (input) => {
    let map = input.trim().split('\n').map(x => x.trim())
    let dirs = map.shift().split('')
    map.shift()
    map = new Map(map.map(x => x.replace('=',',').replace(/[ \(\)]/g, '').split(',')).map(x => [x[0], [x[1],x[2]]]))
    console.log(dirs)
    console.log(map)
    let steps = 0
    let currents = Array.from(map.keys()).filter(x => x.endsWith('A'))
    console.log(currents)
    let zcount = currents.filter(x => x.endsWith('Z')).length
    let visited = new Set()
    while (zcount != currents.length) {
        let idx = steps % dirs.length
        dir = dirs[idx]
        // console.log(`${currents}/${dir}/${zcount}/${steps}`)
        for (i = 0; i < currents.length; i++) {
            let id = i.toString() + idx.toString() + currents[i]
            // console.log(`?: ${id}`)
            // if (id.endsWith('Z')) {
            //     console.log(`visited: ${id}`)
            // }
            if (dir == 'L') {
                currents[i] = map.get(currents[i])[0]
            }
            else {
                currents[i] = map.get(currents[i])[1]
            }
        }
        steps++
        zcount = currents.filter(x => x.endsWith('Z')).length
        if (zcount > 3) console.log(`Z:${zcount}:${currents}`)
    }
    return steps
}

module.exports = { day08_01, day08_02 }
