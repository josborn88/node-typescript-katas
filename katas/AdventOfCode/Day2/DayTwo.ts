export function farmingRoute(routeProgram :string, shouldReorder :boolean) :number {
    
    const waypoints: string[] = [...'roygbv'];

    let program :string[] = [...routeProgram.toLowerCase()];

    if (shouldReorder) {
        program = reorderProgram(program);
    }

    let distanceMoved :number = 0;
    let waypointIndex: number = 1;
    for (let i :number = 0; i < program.length; i++) {
        const targetIndex = waypoints.indexOf(program[i]);
        if (targetIndex === -1) continue;

        const stepsMoved = (targetIndex - waypointIndex + waypoints.length) % waypoints.length + 1;
        distanceMoved += stepsMoved;
        waypointIndex = (targetIndex + 1) % waypoints.length;
    }
    

    return distanceMoved;
}

function reorderProgram(program :string[]) :string[] {

    //So the goal is to make each step as big as we can
    //so r, v,b,g,y,o is the best red to red, then red to o, o to y ect
    //roygbv

    //bad way
    const r :string[]= [];
    const o :string[]= [];
    const y :string[]= [];
    const g :string[]= [];
    const b :string[]= [];
    const v :string[]= [];

    program.forEach(element => {
        if (element === 'r') {
            r.push(element);
        }

        if (element === 'o') {
            o.push(element);
        }
        if (element === 'y') {
            y.push(element);
        }
        if (element === 'g') {
            g.push(element);
        }
        if (element === 'b') {
            b.push(element);
        }
        if (element === 'v') {
            v.push(element);
        }

    });
    return [...r, ...v, ...b, ...g, ...y, ...o];
}
