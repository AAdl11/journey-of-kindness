/* L1: the f shown on each grid cell during the player's turn.
 * g(n) = steps already taken + the real path cost from where the player stands to n
 *        (breadth-first search around buildings, every move costs 1).
 * h(n) = Manhattan distance from n to the current target (the same target as the g/h/f panel).
 * f(n) = g(n) + h(n). A cell you cannot reach gets no f.
 */
(function(root,factory){
    if(typeof module==='object'&&module.exports) module.exports=factory();
    else root.L1CellCost=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
    'use strict';
    const key=(x,y)=>x+','+y;
    function distancesFrom(from,cols,rows,isBlocked){
        const dist=new Map([[key(from.x,from.y),0]]);const queue=[from];
        for(let i=0;i<queue.length;i++){
            const p=queue[i],d=dist.get(key(p.x,p.y));
            for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
                const x=p.x+dx,y=p.y+dy;
                if(x<0||y<0||x>=cols||y>=rows||isBlocked(x,y)||dist.has(key(x,y)))continue;
                dist.set(key(x,y),d+1);queue.push({x,y});
            }
        }
        return dist;
    }
    // Returns a Map "x,y" -> {g,h,f} for every reachable cell.
    function cellCosts({player,steps,target,cols,rows,isBlocked}){
        const dist=distancesFrom(player,cols,rows,isBlocked);const out=new Map();
        for(const [k,d] of dist){
            const [x,y]=k.split(',').map(Number);
            const g=steps+d,h=Math.abs(x-target.x)+Math.abs(y-target.y);
            out.set(k,{g,h,f:g+h});
        }
        return out;
    }
    return {distancesFrom,cellCosts};
});
