// L1 grid f values: compare l1-cell-cost.js against an independent all-pairs computation
// (Floyd-Warshall over the same 8x6 grid), for both maps read straight from level1/index.html.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {cellCosts}=require('../assets/js/l1-cell-cost.js');
const html=fs.readFileSync(path.join(__dirname,'..','level1','index.html'),'utf8');
function readMap(name){
  const block=html.match(new RegExp('const '+name+' = \\{([\\s\\S]*?)\\n\\};'))[1];
  const garcia=block.match(/garcia:\s*\{\s*x:\s*(\d+),\s*y:\s*(\d+)/);
  const obstacles=[...block.match(/obstacles:\s*\[([^\]]*)\]/)[1].matchAll(/\{x:(\d+),y:(\d+)\}/g)].map(m=>({x:+m[1],y:+m[2]}));
  return {garcia:{x:+garcia[1],y:+garcia[2]},obstacles};
}
const COLS=8,ROWS=6,GOAL={x:7,y:5},N=COLS*ROWS,INF=1e9;
function floyd(obstacles){
  const blocked=new Set(obstacles.map(o=>o.x+','+o.y));
  const d=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?0:INF));
  for(let i=0;i<N;i++){const x=i%COLS,y=Math.floor(i/COLS);if(blocked.has(x+','+y))continue;
    for(const [dx,dy] of [[1,0],[0,1]]){const nx=x+dx,ny=y+dy;if(nx>=COLS||ny>=ROWS||blocked.has(nx+','+ny))continue;const j=ny*COLS+nx;d[i][j]=d[j][i]=1;}}
  for(let k=0;k<N;k++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(d[i][k]+d[k][j]<d[i][j])d[i][j]=d[i][k]+d[k][j];
  return {d,blocked};
}
let checks=0;
for(const name of ['MAP_NORMAL','MAP_MASTER']){
  const map=readMap(name);const {d,blocked}=floyd(map.obstacles);
  for(let p=0;p<N;p++){
    const player={x:p%COLS,y:Math.floor(p/COLS)};if(blocked.has(player.x+','+player.y))continue;
    for(const target of [GOAL,map.garcia]) for(const steps of [0,5]){
      const got=cellCosts({player,steps,target,cols:COLS,rows:ROWS,isBlocked:(x,y)=>blocked.has(x+','+y)});
      for(let c=0;c<N;c++){
        const cell={x:c%COLS,y:Math.floor(c/COLS)},k=cell.x+','+cell.y;
        if(blocked.has(k)||d[p][c]>=INF){assert.equal(got.has(k),false,name+' unreachable '+k);checks++;continue;}
        const h=Math.abs(cell.x-target.x)+Math.abs(cell.y-target.y);
        assert.deepEqual(got.get(k),{g:steps+d[p][c],h,f:steps+d[p][c]+h},`${name} player ${player.x},${player.y} cell ${k}`);
        checks++;
      }
    }
  }
}
// The old formula used Manhattan distance from the player, which walks through buildings.
// Show one cell where that differed, so the fix is about real numbers on the board.
{const map=readMap('MAP_NORMAL');const {d}=floyd(map.obstacles);
 const player={x:1,y:2},cell={x:3,y:2},oldG=Math.abs(cell.x-player.x)+Math.abs(cell.y-player.y),newG=d[2*COLS+1][2*COLS+3];
 assert.ok(newG>oldG,'expected a wall detour between (1,2) and (3,2)');checks++;
 console.log(`example: from (1,2) to (3,2) the old g said ${oldG}, the real path is ${newG}`);}
// Walking to the lowest-f NEIGHBOUR is not A*: on the master map it gets stuck behind walls.
// A* takes the lowest f from ALL candidates (the frontier), and the engine finds the true shortest
// route to Mrs. Garcia on both maps. This is why the star tips no longer say "lowest f each step".
const engine=require('../assets/js/astar-engine.js');
for(const name of ['MAP_NORMAL','MAP_MASTER']){
  const map=readMap(name);const blocked=new Set(map.obstacles.map(o=>o.x+','+o.y));const {d}=floyd(map.obstacles);
  let pos={x:0,y:0},steps=0;
  while(!(pos.x===map.garcia.x&&pos.y===map.garcia.y)&&steps<40){
    const costs=cellCosts({player:pos,steps,target:map.garcia,cols:COLS,rows:ROWS,isBlocked:(x,y)=>blocked.has(x+','+y)});
    const nbrs=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:pos.x+dx,y:pos.y+dy})).filter(n=>costs.has(n.x+','+n.y));
    nbrs.sort((a,b)=>costs.get(a.x+','+a.y).f-costs.get(b.x+','+b.y).f);pos=nbrs[0];steps++;
  }
  const greedyReached=pos.x===map.garcia.x&&pos.y===map.garcia.y;
  const res=engine.astarSteps(engine.createGrid({cols:COLS,rows:ROWS,walls:map.obstacles,start:{x:0,y:0},goal:map.garcia}));
  const path=(Array.isArray(res)?res:res.steps).slice(-1)[0].path;
  const shortest=d[0][map.garcia.y*COLS+map.garcia.x];
  assert.equal(path.length-1,shortest,name+': engine A* route to Mrs. Garcia is the shortest');checks++;
  console.log(`${name}: A* route to Mrs. Garcia ${path.length-1} steps (shortest ${shortest}); lowest-f neighbour walk ${greedyReached?'reaches her in '+steps:'never reaches her'}`);
  if(name==='MAP_MASTER'){assert.equal(greedyReached,false,'master map shows the neighbour walk is not A*');checks++;}
}
console.log(JSON.stringify({passed:checks,total:checks}));
