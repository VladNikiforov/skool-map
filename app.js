const positions =
    await fetch('./positions.json')
        .then(r => r.json())



const app =
    new PIXI.Application({

        resizeTo:window,

        background:'#090912',

        antialias:true

    })


document.body.appendChild(
    app.view
)



const world =
    new PIXI.Container()


app.stage.addChild(
    world
)



const MAP_SIZE = 10100

const TILE_SIZE = 2048


const columns =
    Math.ceil(
        MAP_SIZE / TILE_SIZE
    )



let index = 0



for(
    let y = 0;
    y < MAP_SIZE;
    y += TILE_SIZE
){

    for(
        let x = 0;
        x < MAP_SIZE;
        x += TILE_SIZE
    ){

        const tile =
            PIXI.Sprite.from(
                `./map/${index}.png`
            )


        tile.x =
            x - MAP_SIZE / 2


        tile.y =
            y - MAP_SIZE / 2



        world.addChild(
            tile
        )


        index++

    }

}



world.x =
    window.innerWidth / 2


world.y =
    window.innerHeight / 2



let zoom = 1



let dragging = false


let last = {
    x:0,
    y:0
}




// zoom towards mouse

app.view.addEventListener(
    'wheel',
    e=>{


        e.preventDefault()


        const mouseX =
            e.clientX


        const mouseY =
            e.clientY



        const beforeX =
            (mouseX - world.x) / zoom


        const beforeY =
            (mouseY - world.y) / zoom



        zoom *=
            e.deltaY > 0
            ? 0.9
            : 1.1



        zoom =
            Math.max(
                0.2,
                Math.min(
                    zoom,
                    8
                )
            )



        world.scale.set(
            zoom
        )



        world.x =
            mouseX -
            beforeX * zoom


        world.y =
            mouseY -
            beforeY * zoom


    },
    {
        passive:false
    }
)




// move

app.view.addEventListener(
    'pointerdown',
    e=>{

        dragging = true

        last.x =
            e.clientX

        last.y =
            e.clientY

    }
)



window.addEventListener(
    'pointerup',
    ()=>{

        dragging=false

    }
)



window.addEventListener(
    'pointermove',
    e=>{


        if(!dragging)
            return



        world.x +=
            e.clientX-last.x


        world.y +=
            e.clientY-last.y



        last.x =
            e.clientX


        last.y =
            e.clientY


    }
)




// search

const search =
    document.getElementById(
        'search'
    )


const info =
    document.getElementById(
        'info'
    )



search.addEventListener(
    'input',
    ()=>{


        const value =
            search.value
                .toLowerCase()
                .trim()



        if(!value)
            return



        const user =
            positions.find(
                p =>
                    p.username
                        .toLowerCase()
                        .includes(value)
            )



        if(!user)
            return



        focus(
            user
        )

    }
)




function focus(user){


    const scale =
        3



    zoom =
        scale



    world.scale.set(
        zoom
    )



    world.x =
        window.innerWidth / 2 -
        user.x * zoom



    world.y =
        window.innerHeight / 2 -
        user.y * zoom



    info.innerHTML = `

    <b>${user.name || user.username}</b>
    <br>
    @${user.username}
    <br>
    Level ${user.level}
    <br>
    Joined ${user.joined}

    `


    info.style.display =
        'block'

}