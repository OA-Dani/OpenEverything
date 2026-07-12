let shortcut_key = "Alt"
let shortcut_mouse_button = "0" // 0-4 -> left, middle, right, back, forward
let is_mouse_button_pressed = false
let is_key_pressed = false

const checkSelectBoxCollision = (select_box_absolute_positions, element_absolute_positions) => {

}

const getElementAbsolutePosition = (node) => {
    const element_relative_position = node.getBoundingClientRect()
    element_absolute_top = window.scrollY + element_relative_position.y
    element_absolute_left = window.scrollX + element_relative_position.x
    element_absolute_right = element_absolute_left + element_relative_position.width
    element_absolute_bottom = element_absolute_top + element_relative_position.height
    return {
        node: node,
        x0: element_absolute_left,
        x1: element_absolute_right,
        y0: element_absolute_bottom,
        y1: element_absolute_top
    }
}

const all_links = Array.from(document.querySelectorAll("a"))
const links_and_positions = {}
for (let i in all_links) {
    links_and_positions[all_links[i]] = getElementAbsolutePosition(all_links[i])
}
console.log(links_and_positions)

const select_box_absolute_positions = {
    x0: 0,
    x1: 0,
    y0: 0,
    y1: 0
}
const select_box = document.createElement("div")
select_box.style.position = "absolute"
select_box.setAttribute("id", "select_box")
select_box.style = `
    position:absolute;
    background-color:transparent;
    width:0px;
    height:0px;
    z-index:99;
    border:5px solid red;
    box-sizing: border-box;
    `
window.addEventListener("blur", (e) => {
    console.log("Lost focus")
    is_key_pressed = false
})

document.addEventListener("keydown", (e) => {
    console.log(e.key)
    if (e.key != shortcut_key) {
        return
    }
    is_key_pressed = true



})

document.addEventListener("keyup", (e) => {
    if (e.key != shortcut_key) { return }
    is_key_pressed = false
})


document.addEventListener("mousedown", (e) => {
    if (e.button != shortcut_mouse_button || is_key_pressed != true) { return }
    e.preventDefault()
    is_mouse_button_pressed = true
    /* console.log(e.x)
    console.log(e.pageX)
    console.log(e.clientX)
    console.log(e.offsetX)
    console.log(e.screenX)
    console.log(e.movementX)

    console.log(e.y)
    console.log(e.pageY)
    console.log(e.clientY)
    console.log(e.offsetY)
    console.log(e.screenY)
    console.log(e.movementY) */


    select_box.style.top = e.pageY + "px" // Use pageY or pageX for now
    select_box.style.left = e.pageX + "px"

    document.body.appendChild(select_box)
    console.log(select_box.getAttribute("id"))

})

document.addEventListener("mouseup", (e) => {
    if (e.button != shortcut_mouse_button) { return }
    is_mouse_button_pressed = false
    document.getElementById("select_box")
})

document.addEventListener("mousemove", (e) => {
    if (!is_key_pressed || !is_mouse_button_pressed) { return }
    const sb = document.getElementById("select_box")
    sb.style.height = (e.pageY - parseInt(sb.style.top)) + "px"
    sb.style.width = (e.pageX - parseInt(sb.style.left)) + "px"
    // get all links then compare positions to select box
})

const observer = new MutationObserver((mutation_list, observer) => {
    for (const mutation of mutation_list) {
        if (mutation.addedNodes.length <= 0) { continue }
        for (const added_node of mutation.addedNodes) {
            added_node_anchor_list = added_node.getElementsByTagName("a")
            if (added_node_anchor_list.length <= 0) {

                continue
            }
            for (const added_node_anchor of added_node_anchor_list) {
                if (!added_node_anchor.href || added_node_anchor.href.length < 1) { continue }
                links_and_positions[added_node_anchor] = getElementAbsolutePosition(added_node_anchor)

            }

        }
    }
}
)

observer.observe(document.body, { attributes: false, childList: true, subtree: true })
