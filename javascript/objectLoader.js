'use strict';
import GraphicObj from "./graphicObj.js";

import{
loadObject,
setVertAndColBOforObj,
setUniformVariablesForObj,
matchAttributeToolPos,
loadTexture,
loadVideoTexture,
getTvState
}from "./utilities.js";
import {
    setPositionVector,
} from "./matrix.js";



export async function loadRoom(objList, gl, program){

    let wwd = new GraphicObj("wall_with_door");
    await loadObject("./3dModels/room/wall_with_door.obj", wwd);
    objList.push(wwd);
    setVertAndColBOforObj(wwd, gl);
    setUniformVariablesForObj(wwd, gl, program);
    loadTexture(gl, wwd, gl.TEXTURE0, 0, "wwd");
    setPositionVector(wwd, [1,1,1], [0,0,0], [0,0,-0.5]);

    let floor = new GraphicObj("floor");
    await loadObject("./3dModels/room/floor.obj", floor);
    objList.push(floor);
    setVertAndColBOforObj(floor, gl);
    setUniformVariablesForObj(floor, gl, program);
    loadTexture(gl, floor, gl.TEXTURE1, 1, "floor");
    setPositionVector(floor, [1,1,1], [0,0,0], [0,0,0]);
    
    let wwow = new GraphicObj("wall_with_one_window");
    await loadObject("./3dModels/room/wall_with_one_window.obj", wwow); 
    objList.push(wwow);
    setVertAndColBOforObj(wwow, gl);
    setUniformVariablesForObj(wwow, gl, program);
    loadTexture(gl, wwow, gl.TEXTURE2, 2, "wwow");
    setPositionVector(wwow, [1,1,1], [0,0,0], [0,0,0]);

    let www = new GraphicObj("wall_without_windows");
    await loadObject("./3dModels/room/wall_without_window.obj", www); 
    objList.push(www);
    setVertAndColBOforObj(www, gl);
    setUniformVariablesForObj(www, gl, program);
    loadTexture(gl, www, gl.TEXTURE3, 3, "www");
    setPositionVector(www, [1,1,1], [0,0,0], [0,0,0]);
    
    let ceiling = new GraphicObj("ceiling");
    await loadObject("./3dModels/room/floor.obj", ceiling);
    objList.push(ceiling);
    setVertAndColBOforObj(ceiling, gl);
    setUniformVariablesForObj(ceiling, gl, program);
    loadTexture(gl, ceiling, gl.TEXTURE1, 1, "floor");
    setPositionVector(ceiling, [1,1,1], [180,0,0], [0,-70,0]);


    let wwtw = new GraphicObj("wall_with_two_windows");
    await loadObject("./3dModels/room/wall_with_two_windows.obj", wwtw);
    objList.push(wwtw);
    setVertAndColBOforObj(wwtw, gl);
    setUniformVariablesForObj(wwtw, gl, program);
    loadTexture(gl, wwtw, gl.TEXTURE5, 5, "wwtw");
    setPositionVector(wwtw, [1,1,1], [0,0,0], [0,0,0]);
    
    let wooden_beam_left = new GraphicObj("wooden_beam");
    await loadObject("./3dModels/room/wooden_beam.obj", wooden_beam_left);
    objList.push(wooden_beam_left);
    setVertAndColBOforObj(wooden_beam_left, gl);
    setUniformVariablesForObj(wooden_beam_left, gl, program);
    loadTexture(gl, wooden_beam_left, gl.TEXTURE6, 6, "beam");
    setPositionVector(wooden_beam_left, [1,1,1], [0,0,0], [-15,-1,0]);


    let wooden_beam_middle = new GraphicObj("wooden_beam");
    await loadObject("./3dModels/room/wooden_beam.obj", wooden_beam_middle);
    objList.push(wooden_beam_middle);
    setVertAndColBOforObj(wooden_beam_middle, gl);
    setUniformVariablesForObj(wooden_beam_middle, gl, program);
    loadTexture(gl, wooden_beam_middle, gl.TEXTURE6, 6, "beam");
    setPositionVector(wooden_beam_middle, [1,1,1], [0,0,0], [60,-1,0]);

    let wooden_beam_right = new GraphicObj("wooden_beam");
    await loadObject("./3dModels/room/wooden_beam.obj", wooden_beam_right);
    objList.push(wooden_beam_right);
    setVertAndColBOforObj(wooden_beam_right, gl);
    setUniformVariablesForObj(wooden_beam_right, gl, program);
    loadTexture(gl, wooden_beam_right, gl.TEXTURE6, 6, "beam");
    setPositionVector(wooden_beam_right, [1,1,1], [0,0,0], [140,-1,0]);
    
    let door = new GraphicObj("door");
    await loadObject("./3dModels/room/door.obj", door);
    objList.push(door);
    setVertAndColBOforObj(door, gl);
    setUniformVariablesForObj(door, gl, program);
    loadTexture(gl, door, gl.TEXTURE6, 6, "beam");
    setPositionVector(door, [1,1,1], [0,0,0], [0,0,0]);

    let door_knob = new GraphicObj("door_knob");
    await loadObject("./3dModels/room/door_knob.obj", door_knob);
    objList.push(door_knob);
    setVertAndColBOforObj(door_knob, gl);
    setUniformVariablesForObj(door_knob, gl, program);
    loadTexture(gl, door_knob, gl.TEXTURE10, 10, "knob");
    setPositionVector(door_knob, [1,1,1], [0,0,0], [0,0,0]);

    let door_lock = new GraphicObj("door_lock");
    await loadObject("./3dModels/room/lock.obj", door_lock);
    objList.push(door_lock);
    setVertAndColBOforObj(door_lock, gl);
    setUniformVariablesForObj(door_lock, gl, program);
    loadTexture(gl, door_lock, gl.TEXTURE11, 11, "lock");
    setPositionVector(door_lock, [1,1,1], [0,0,0], [0,0,0]);

    //------------------------bars links-----------------------------

    let win1_vertical_window_bar = new GraphicObj("vertical_window_bar");
    await loadObject("./3dModels/room/vertical_window_bar.obj", win1_vertical_window_bar);
    objList.push(win1_vertical_window_bar);
    setVertAndColBOforObj(win1_vertical_window_bar, gl);
    setUniformVariablesForObj(win1_vertical_window_bar, gl, program);
    loadTexture(gl, win1_vertical_window_bar, gl.TEXTURE6, 6, "beam");
    setPositionVector(win1_vertical_window_bar, [1,1,1], [0,0,0], [0,0,0]);

    let win1_horizontal_window_bar_top = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win1_horizontal_window_bar_top);
    objList.push(win1_horizontal_window_bar_top);
    setVertAndColBOforObj(win1_horizontal_window_bar_top, gl);
    setUniformVariablesForObj(win1_horizontal_window_bar_top, gl, program);
    loadTexture(gl, win1_horizontal_window_bar_top, gl.TEXTURE6, 6, "beam");
    setPositionVector(win1_horizontal_window_bar_top, [1,1,1], [0,0,0], [0,0,0]);

    let win1_horizontal_window_bar_middle = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win1_horizontal_window_bar_middle);
    objList.push(win1_horizontal_window_bar_middle);
    setVertAndColBOforObj(win1_horizontal_window_bar_middle, gl);
    setUniformVariablesForObj(win1_horizontal_window_bar_middle, gl, program);
    loadTexture(gl, win1_horizontal_window_bar_middle, gl.TEXTURE6, 6, "beam");
    setPositionVector(win1_horizontal_window_bar_middle, [1,1,1], [0,0,0], [0,-10,0]);

    let win1_horizontal_window_bar_bottom = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win1_horizontal_window_bar_bottom);
    objList.push(win1_horizontal_window_bar_bottom);
    setVertAndColBOforObj(win1_horizontal_window_bar_bottom, gl);
    setUniformVariablesForObj(win1_horizontal_window_bar_bottom, gl, program);
    loadTexture(gl, win1_horizontal_window_bar_bottom, gl.TEXTURE6, 6, "beam");
    setPositionVector(win1_horizontal_window_bar_bottom, [1,1,1], [0,0,0], [0,-20,0]);

    //--------------------------------------Bars vom mittleren Fenster--------------------------------------------------

    let win2_vertical_window_bar = new GraphicObj("vertical_window_bar");
    await loadObject("./3dModels/room/vertical_window_bar.obj", win2_vertical_window_bar);
    objList.push(win2_vertical_window_bar);
    setVertAndColBOforObj(win2_vertical_window_bar, gl);
    setUniformVariablesForObj(win2_vertical_window_bar, gl, program);
    loadTexture(gl, win2_vertical_window_bar, gl.TEXTURE6, 6, "beam");
    setPositionVector(win2_vertical_window_bar, [1,1,1], [0,-90,0], [26, 0,-47.75]);

    let win2_horizontal_window_bar_top = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win2_horizontal_window_bar_top);
    objList.push(win2_horizontal_window_bar_top);
    setVertAndColBOforObj(win2_horizontal_window_bar_top, gl);
    setUniformVariablesForObj(win2_horizontal_window_bar_top, gl, program);
    loadTexture(gl, win2_horizontal_window_bar_top, gl.TEXTURE6, 6, "beam");
    setPositionVector(win2_horizontal_window_bar_top, [1,1,1], [0,-90,0], [26,0,-47.75]);

    let win2_horizontal_window_bar_middle = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win2_horizontal_window_bar_middle);
    objList.push(win2_horizontal_window_bar_middle);
    setVertAndColBOforObj(win2_horizontal_window_bar_middle, gl);
    setUniformVariablesForObj(win2_horizontal_window_bar_middle, gl, program);
    loadTexture(gl, win2_horizontal_window_bar_middle, gl.TEXTURE6, 6, "beam");
    setPositionVector(win2_horizontal_window_bar_middle, [1,1,1], [0,-90,0], [26,-10,-47.75]);

    let win2_horizontal_window_bar_bottom = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win2_horizontal_window_bar_bottom);
    objList.push(win2_horizontal_window_bar_bottom);
    setVertAndColBOforObj(win2_horizontal_window_bar_bottom, gl);
    setUniformVariablesForObj(win2_horizontal_window_bar_bottom, gl, program);
    loadTexture(gl, win2_horizontal_window_bar_bottom, gl.TEXTURE6, 6, "beam");
    setPositionVector(win2_horizontal_window_bar_bottom, [1,1,1], [0,-90,0], [26,-20,-47.75]);

    //--------------------------------------Bars vom rechten fenster--------------------------------------------------

    let win3_vertical_window_bar = new GraphicObj("vertical_window_bar");
    await loadObject("./3dModels/room/vertical_window_bar.obj", win3_vertical_window_bar);
    objList.push(win3_vertical_window_bar);
    setVertAndColBOforObj(win3_vertical_window_bar, gl);
    setUniformVariablesForObj(win3_vertical_window_bar, gl, program);
    loadTexture(gl, win3_vertical_window_bar, gl.TEXTURE6, 6, "beam");
    setPositionVector(win3_vertical_window_bar, [1,1,1], [0,-90,0], [26, 0, 42.4]);

    let win3_horizontal_window_bar_top = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win3_horizontal_window_bar_top);
    objList.push(win3_horizontal_window_bar_top);
    setVertAndColBOforObj(win3_horizontal_window_bar_top, gl);
    setUniformVariablesForObj(win3_horizontal_window_bar_top, gl, program);
    loadTexture(gl, win3_horizontal_window_bar_top, gl.TEXTURE6, 6, "beam");
    setPositionVector(win3_horizontal_window_bar_top, [1,1,1], [0,-90,0], [26, 0, 42.4]);

    let win3_horizontal_window_bar_middle = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win3_horizontal_window_bar_middle);
    objList.push(win3_horizontal_window_bar_middle);
    setVertAndColBOforObj(win3_horizontal_window_bar_middle, gl);
    setUniformVariablesForObj(win3_horizontal_window_bar_middle, gl, program);
    loadTexture(gl, win3_horizontal_window_bar_middle, gl.TEXTURE6, 6, "beam");
    setPositionVector(win3_horizontal_window_bar_middle, [1,1,1], [0,-90,0], [26, -10, 42.4]);

    let win3_horizontal_window_bar_bottom = new GraphicObj("horizontal_window_bar");
    await loadObject("./3dModels/room/horizontal_window_bar.obj", win3_horizontal_window_bar_bottom);
    objList.push(win3_horizontal_window_bar_bottom);
    setVertAndColBOforObj(win3_horizontal_window_bar_bottom, gl);
    setUniformVariablesForObj(win3_horizontal_window_bar_bottom, gl, program);
    loadTexture(gl, win3_horizontal_window_bar_bottom, gl.TEXTURE6, 6, "beam");
    setPositionVector(win3_horizontal_window_bar_bottom, [1,1,1], [0,-90,0], [26, -20, 42.4]);

    //------------------------------------Lampe links-----------------------------------------------------------

    let lamp_cable_left = new GraphicObj("lamp_shade");
    await loadObject("./3dModels/room/lamp_cable.obj", lamp_cable_left);
    objList.push(lamp_cable_left);
    setVertAndColBOforObj(lamp_cable_left, gl);
    setUniformVariablesForObj(lamp_cable_left, gl, program);
    loadTexture(gl, lamp_cable_left, gl.TEXTURE4, 4, "lamp");
    setPositionVector(lamp_cable_left, [1,1,1], [0,0,0], [-135,0,0]);
    
    let lamp_shade_left = new GraphicObj("lamp_cable");
    await loadObject("./3dModels/room/lamp_shade.obj", lamp_shade_left);
    objList.push(lamp_shade_left);
    setVertAndColBOforObj(lamp_shade_left, gl);
    setUniformVariablesForObj(lamp_shade_left, gl, program);
    loadTexture(gl, lamp_shade_left, gl.TEXTURE4, 4, "lamp");

    setPositionVector(lamp_shade_left, [1,1,1], [0,0,0], [-135,0,0]);

    let incandescent_bulb_left = new GraphicObj("incandescent_bulb");
    await loadObject("./3dModels/room/incandescent_bulb.obj", incandescent_bulb_left);
    objList.push(incandescent_bulb_left);
    setVertAndColBOforObj(incandescent_bulb_left, gl);
    setUniformVariablesForObj(incandescent_bulb_left, gl, program);
    loadTexture(gl, incandescent_bulb_left, gl.TEXTURE4, 4, "bulb");

    incandescent_bulb_left.setColor([1.0, 1.0, 1.0]);
    setPositionVector(incandescent_bulb_left, [1,1,1], [0,0,0], [-135,0,0]);

    //---------------------------------------mittlere Lampe---------------------------------------------------------

    let lamp_cable_middle = new GraphicObj("lamp_shade");
    await loadObject("./3dModels/room/lamp_cable.obj", lamp_cable_middle);
    objList.push(lamp_cable_middle);
    setVertAndColBOforObj(lamp_cable_middle, gl);
    setUniformVariablesForObj(lamp_cable_middle, gl, program);
    loadTexture(gl, lamp_cable_middle, gl.TEXTURE4, 4, "lamp");

    setPositionVector(lamp_cable_middle, [1,1,1], [0,0,0], [-65,0,0]);
    
    let lamp_shade_middle = new GraphicObj("lamp_cable");
    await loadObject("./3dModels/room/lamp_shade.obj", lamp_shade_middle);
    objList.push(lamp_shade_middle);
    setVertAndColBOforObj(lamp_shade_middle, gl);
    setUniformVariablesForObj(lamp_shade_middle, gl, program);
    loadTexture(gl, lamp_shade_middle, gl.TEXTURE4, 4, "lamp");
    

    setPositionVector(lamp_shade_middle, [1,1,1], [0,0,0], [-65,0,0]);

    let incandescent_bulb_middle = new GraphicObj("incandescent_bulb");
    await loadObject("./3dModels/room/incandescent_bulb.obj", incandescent_bulb_middle);
    objList.push(incandescent_bulb_middle);
    setVertAndColBOforObj(incandescent_bulb_middle, gl);
    setUniformVariablesForObj(incandescent_bulb_middle, gl, program);
    loadTexture(gl, incandescent_bulb_middle, gl.TEXTURE4, 4, "bulb");

    incandescent_bulb_middle.setColor([1.0, 1.0, 0.6]);
    setPositionVector(incandescent_bulb_middle, [1,1,1], [0,0,0], [-65,0,0]);

    //-----------------------------------------rechte Lampe--------------------------------------------------------

    let lamp_cable_right = new GraphicObj("lamp_shade");
    await loadObject("./3dModels/room/lamp_cable.obj", lamp_cable_right);
    objList.push(lamp_cable_right);
    setVertAndColBOforObj(lamp_cable_right, gl);
    setUniformVariablesForObj(lamp_cable_right, gl, program);
    loadTexture(gl, lamp_cable_right, gl.TEXTURE4, 4, "lamp");
    

    setPositionVector(lamp_cable_right, [1,1,1], [0,0,0], [0,0,0]);
    
    let lamp_shade_right = new GraphicObj("lamp_cable");
    await loadObject("./3dModels/room/lamp_shade.obj", lamp_shade_right);
    objList.push(lamp_shade_right);
    setVertAndColBOforObj(lamp_shade_right, gl);
    setUniformVariablesForObj(lamp_shade_right, gl, program);
    loadTexture(gl, lamp_shade_right, gl.TEXTURE4, 4, "lamp");

    setPositionVector(lamp_shade_right, [1,1,1], [0,0,0], [0,0,0]);

    let incandescent_bulb_right = new GraphicObj("incandescent_bulb");
    await loadObject("./3dModels/room/incandescent_bulb.obj", incandescent_bulb_right);
    objList.push(incandescent_bulb_right);
    setVertAndColBOforObj(incandescent_bulb_right, gl);
    setUniformVariablesForObj(incandescent_bulb_right, gl, program);
    loadTexture(gl, incandescent_bulb_right, gl.TEXTURE4, 4, "bulb");

    incandescent_bulb_right.setColor([1.0, 1.0, 1.0]);
    setPositionVector(incandescent_bulb_right, [1,1,1], [0,0,0], [0,0,0]);
}

export async function loadSpitfire(objList, gl, program){

    let hull = new GraphicObj("hull");
    await loadObject("./3dModels/spitfire/Spitfire.obj", hull);
    objList.push(hull);
    setVertAndColBOforObj(hull, gl);
    setUniformVariablesForObj(hull, gl, program);
    loadTexture(gl, hull, gl.TEXTURE9, 9, "hull");
    setPositionVector(hull, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
    
    let stand = new GraphicObj("stand");
    await loadObject("./3dModels/spitfire/Spitfire_stand.obj", stand);
    objList.push(stand);
    setVertAndColBOforObj(stand, gl);
    setUniformVariablesForObj(stand, gl, program);
    loadTexture(gl, stand, gl.TEXTURE4, 4, "lamp");
    setPositionVector(stand, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
    
    let blade1 = new GraphicObj("blade1");
    await loadObject("./3dModels/spitfire/propeller_blade.obj", blade1);
    objList.push(blade1);
    setVertAndColBOforObj(blade1, gl);
    setUniformVariablesForObj(blade1, gl, program);
    loadTexture(gl, blade1, gl.TEXTURE10, 10, "blade");
    setPositionVector(blade1, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let blade2 = new GraphicObj("blade2");
    await loadObject("./3dModels/spitfire/propeller_blade2.obj", blade2);
    objList.push(blade2);
    setVertAndColBOforObj(blade2, gl);
    setUniformVariablesForObj(blade2, gl, program);
    loadTexture(gl, blade2, gl.TEXTURE10, 10, "blade");
    setPositionVector(blade2, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let blade3 = new GraphicObj("blade3");
    await loadObject("./3dModels/spitfire/propeller_blade3.obj", blade3);
    objList.push(blade3);
    setVertAndColBOforObj(blade3, gl);
    setUniformVariablesForObj(blade3, gl, program);
    loadTexture(gl, blade3, gl.TEXTURE10, 10, "blade");
    setPositionVector(blade3, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
    
    let exhause1 = new GraphicObj("exhause1");
    await loadObject("./3dModels/spitfire/exhause.obj", exhause1);
    objList.push(exhause1);
    setVertAndColBOforObj(exhause1, gl);
    setUniformVariablesForObj(exhause1, gl, program);
    loadTexture(gl, exhause1, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause1, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let exhause2 = new GraphicObj("exhause2");
    await loadObject("./3dModels/spitfire/exhause2.obj", exhause2);
    objList.push(exhause2);
    setVertAndColBOforObj(exhause2, gl);
    setUniformVariablesForObj(exhause2, gl, program);
    loadTexture(gl, exhause2, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause2, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let exhause3 = new GraphicObj("exhause3");
    await loadObject("./3dModels/spitfire/exhause3.obj", exhause3);
    objList.push(exhause3);
    setVertAndColBOforObj(exhause3, gl);
    setUniformVariablesForObj(exhause3, gl, program);
    loadTexture(gl, exhause3, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause3, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let exhause4 = new GraphicObj("exhause4");
    await loadObject("./3dModels/spitfire/exhause4.obj", exhause4);
    objList.push(exhause4);
    setVertAndColBOforObj(exhause4, gl);
    setUniformVariablesForObj(exhause4, gl, program);
    loadTexture(gl, exhause4, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause4, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let exhause5 = new GraphicObj("exhause5");
    await loadObject("./3dModels/spitfire/exhause5.obj", exhause5);
    objList.push(exhause5);
    setVertAndColBOforObj(exhause5, gl);
    setUniformVariablesForObj(exhause5, gl, program);
    loadTexture(gl, exhause5, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause5, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);

    let exhause6 = new GraphicObj("exhause6");
    await loadObject("./3dModels/spitfire/exhause6.obj", exhause6);
    objList.push(exhause6);
    setVertAndColBOforObj(exhause6, gl);
    setUniformVariablesForObj(exhause6, gl, program);
    loadTexture(gl, exhause6, gl.TEXTURE12, 12, "exhause");
    setPositionVector(exhause6, [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
    
}

export async function loadSofa(objList, gl, program){

    let sofa = new GraphicObj("sofa");
    await loadObject("./3dModels/sofa/sofa.obj", sofa);
    objList.push(sofa);
    setVertAndColBOforObj(sofa, gl);
    setUniformVariablesForObj(sofa, gl, program);
    loadTexture(gl, sofa, gl.TEXTURE4, 4, "sofa");
    setPositionVector(sofa,  [6,6,6], [0,0,0], [0,-1,-16.2]);
    
    let legs = new GraphicObj("leg");
    await loadObject("./3dModels/sofa/legs.obj", legs);
    objList.push(legs);
    setVertAndColBOforObj(legs, gl);
    setUniformVariablesForObj(legs, gl, program);
    loadTexture(gl, legs, gl.TEXTURE4, 4, "lamp");
    setPositionVector(legs,  [6,6,6], [0,0,0], [0,-1,-16.2]);
}

export async function loadUnionJack(objList, gl, program) {

    let flag = new GraphicObj("flag");
    await loadObject("./3dModels/union_jack/flag.obj", flag);
    objList.push(flag);
    setVertAndColBOforObj(flag, gl);
    setUniformVariablesForObj(flag, gl, program);
    loadTexture(gl, flag, gl.TEXTURE7, 7, "flag");
    setPositionVector(flag,  [1,1,1], [0,90,0], [-40,0,-90]);



    let lance = new GraphicObj("lance");
    await loadObject("./3dModels/union_jack/lance.obj", lance);
    objList.push(lance);
    setVertAndColBOforObj(lance, gl);
    setUniformVariablesForObj(lance, gl, program);
    loadTexture(gl, lance, gl.TEXTURE8, 8, "lance");
    setPositionVector(lance,  [1,1,1], [0,90,0], [-40,0,-90]);
    
}

let RotateYvalue =0;

let rotateBool = false;

export function rotateAroundOwnAxis(obj, angleIncrement) {

    if(getTvState()=="trooper_vid"){
        if(rotateBool){
            RotateYvalue -= angleIncrement;
        }else{
            RotateYvalue += angleIncrement;
        }

        if(RotateYvalue>180){
            rotateBool= true;
            RotateYvalue=180;
        }

        if(RotateYvalue<0){
            rotateBool= false;
            RotateYvalue=0;
        }

        setPositionVector(obj, [1,1,1], [0,RotateYvalue,0], [0,0,0]);
    }else{
        RotateYvalue -= angleIncrement;
        setPositionVector(obj, [0.4,0.4,0.4], [0,(RotateYvalue*(-1)),0], [0,95,68])

        if(RotateYvalue<=-360){
            RotateYvalue = 0;
        }
    }


}

export async function loadPaintings(objList, gl, program) {

    let acesHigh = new GraphicObj("acesHigh");
    await loadObject("./3dModels/paintings/aces_high_painting.obj", acesHigh);
    objList.push(acesHigh);
    setVertAndColBOforObj(acesHigh, gl);
    setUniformVariablesForObj(acesHigh, gl, program);
    loadTexture(gl, acesHigh, gl.TEXTURE8, 8, "aces_high");
    setPositionVector(acesHigh,  [0.8,0.8,0.8], [0,180,0], [-123.5,50,0]);

    let trooper = new GraphicObj("trooper");
    await loadObject("./3dModels/paintings/painting1_the_trooper.obj", trooper);
    objList.push(trooper);
    setVertAndColBOforObj(trooper, gl);
    setUniformVariablesForObj(trooper, gl, program);
    loadTexture(gl, trooper, gl.TEXTURE8, 8, "trooper");
    setPositionVector(trooper,  [0.8,0.8,0.8], [0,0,0], [-123.5,50,50]);

   let band = new GraphicObj("band");
    await loadObject("./3dModels/paintings/painting1_the_trooper.obj", band);
    objList.push(band);
    setVertAndColBOforObj(band, gl);
    setUniformVariablesForObj(band, gl, program);
    loadTexture(gl, band, gl.TEXTURE8, 8, "band");
    setPositionVector(band,  [0.8,0.8,0.8], [90,0,90], [-92,0,-55]);

    let a_matter = new GraphicObj("a_matter_of_live_and_death");
    await loadObject("./3dModels/covers/cover_1.obj", a_matter);
    objList.push(a_matter);
    setVertAndColBOforObj(a_matter, gl);
    setUniformVariablesForObj(a_matter, gl, program);
    loadTexture(gl, a_matter, gl.TEXTURE8, 8, "a_matter_of_live_and_death");
    setPositionVector(a_matter, [0.5,0.5,0.5], [0,90,0], [-140,100,0]);

   let brave = new GraphicObj("brave_new_world");
    await loadObject("./3dModels/covers/cover_1.obj", brave);
    objList.push(brave);
    setVertAndColBOforObj(brave, gl);
    setUniformVariablesForObj(brave, gl, program);
    loadTexture(gl, brave, gl.TEXTURE8, 8, "brave_new_world");
    setPositionVector(brave, [0.5,0.5,0.5], [0,90,0], [-140,80,140]);

    let fear = new GraphicObj("fear_of_the_dark");
    await loadObject("./3dModels/covers/cover_1.obj", fear);
    objList.push(fear);
    setVertAndColBOforObj(fear, gl);
    setUniformVariablesForObj(fear, gl, program);
    loadTexture(gl, fear, gl.TEXTURE8, 8, "fear_of_the_dark");
    setPositionVector(fear, [0.5,0.5,0.5], [0,90,0], [-140.5,90,70]);

    
    let ironMaiden = new GraphicObj("iron_maiden");
    await loadObject("./3dModels/covers/cover_1.obj", ironMaiden);
    objList.push(ironMaiden);
    setVertAndColBOforObj(ironMaiden, gl);
    setUniformVariablesForObj(ironMaiden, gl, program);
    loadTexture(gl, ironMaiden, gl.TEXTURE8, 8, "iron_maiden");
    setPositionVector(ironMaiden, [0.5,0.5,0.5], [0,90,0], [-140.5,50,30]);

   let dance = new GraphicObj("dance_of_death");
    await loadObject("./3dModels/covers/cover_1.obj", dance);
    objList.push(dance);
    setVertAndColBOforObj(dance, gl);
    setUniformVariablesForObj(dance, gl, program);
    loadTexture(gl, dance, gl.TEXTURE8, 8, "dance_of_death");
    setPositionVector(dance, [0.5,0.5,0.5], [0,90,0], [-140.5,80,-150]);

   let killers = new GraphicObj("killers");
    await loadObject("./3dModels/covers/cover_1.obj", killers);
    objList.push(killers);
    setVertAndColBOforObj(killers, gl);
    setUniformVariablesForObj(killers, gl, program);
    loadTexture(gl, killers, gl.TEXTURE8, 8, "killers");
    setPositionVector(killers, [0.5,0.5,0.5], [0,-90,0], [-146,95,150]);

    let noPrayer = new GraphicObj("no_prayer_for_the_dying");
    await loadObject("./3dModels/covers/cover_1.obj", noPrayer);
    objList.push(noPrayer);
    setVertAndColBOforObj(noPrayer, gl);
    setUniformVariablesForObj(noPrayer, gl, program);
    loadTexture(gl, noPrayer, gl.TEXTURE8, 8, "no_prayer_for_the_dying");
    setPositionVector(noPrayer, [0.5,0.5,0.5], [0,-90,0], [-146,55,150]);

   let mind = new GraphicObj("piece_of_mind");
    await loadObject("./3dModels/covers/cover_1.obj", mind);
    objList.push(mind);
    setVertAndColBOforObj(mind, gl);
    setUniformVariablesForObj(mind, gl, program);
    loadTexture(gl, mind, gl.TEXTURE8, 8, "piece_of_mind");
    setPositionVector(mind, [0.5,0.5,0.5], [0,-90,0], [-146,95,-150]);

   let beast = new GraphicObj("number_of_the_beast");
    await loadObject("./3dModels/covers/cover_1.obj", beast);
    objList.push(beast);
    setVertAndColBOforObj(beast, gl);
    setUniformVariablesForObj(beast, gl, program);
    loadTexture(gl, beast, gl.TEXTURE8, 8, "number_of_the_beast");
    setPositionVector(beast, [0.5,0.5,0.5], [0,-90,0], [-146,55,-150]);

   let slave = new GraphicObj("powerslave");
    await loadObject("./3dModels/covers/cover_1.obj", slave);
    objList.push(slave);
    setVertAndColBOforObj(slave, gl);
    setUniformVariablesForObj(slave, gl, program);
    loadTexture(gl, slave, gl.TEXTURE8, 8, "powerslave");
    setPositionVector(slave, [0.5,0.5,0.5], [0,180,0], [-199,95,90]);

    let senjutsu = new GraphicObj("senjutsu");
    await loadObject("./3dModels/covers/cover_1.obj", senjutsu);
    objList.push(senjutsu);
    setVertAndColBOforObj(senjutsu, gl);
    setUniformVariablesForObj(senjutsu, gl, program);
    loadTexture(gl, senjutsu, gl.TEXTURE8, 8, "senjutsu");
    setPositionVector(senjutsu, [0.5,0.5,0.5], [0,180,0], [-199,55,90]);

    let somewhere = new GraphicObj("somewhere_in_time");
    await loadObject("./3dModels/covers/cover_1.obj", somewhere);
    objList.push(somewhere);
    setVertAndColBOforObj(somewhere, gl);
    setUniformVariablesForObj(somewhere, gl, program);
    loadTexture(gl, somewhere, gl.TEXTURE8, 8, "somewhere_in_time");
    setPositionVector(somewhere, [0.5,0.5,0.5], [0,180,0], [-199,95,-90]);

    let seventh_son = new GraphicObj("seventh_son");
    await loadObject("./3dModels/covers/cover_1.obj", seventh_son);
    objList.push(seventh_son);
    setVertAndColBOforObj(seventh_son, gl);
    setUniformVariablesForObj(seventh_son, gl, program);
    loadTexture(gl, seventh_son, gl.TEXTURE8, 8, "seventh_son");
    setPositionVector(seventh_son, [0.5,0.5,0.5], [0,180,0], [-199,55,-90]);

 //-------------------------------------------------------------------------

    let souls = new GraphicObj("book_of_souls");
    await loadObject("./3dModels/covers/cover_1.obj", souls);
    objList.push(souls);
    setVertAndColBOforObj(souls, gl);
    setUniformVariablesForObj(souls, gl, program);
    loadTexture(gl, souls, gl.TEXTURE8, 8, "book_of_souls");
    setPositionVector(souls, [0.5,0.5,0.5], [0,0,0], [-198,95,-60]);

    let frontier = new GraphicObj("final_frontier");
    await loadObject("./3dModels/covers/cover_1.obj", frontier);
    objList.push(frontier);
    setVertAndColBOforObj(frontier, gl);
    setUniformVariablesForObj(frontier, gl, program);
    loadTexture(gl, frontier, gl.TEXTURE8, 8, "final_frontier");
    setPositionVector(frontier, [0.5,0.5,0.5], [0,0,0], [-198,55,-60]);

    let xFactor = new GraphicObj("x_factor");
    await loadObject("./3dModels/covers/cover_1.obj", xFactor);
    objList.push(xFactor);
    setVertAndColBOforObj(xFactor, gl);
    setUniformVariablesForObj(xFactor, gl, program);
    loadTexture(gl, xFactor, gl.TEXTURE8, 8, "x_factor");
    setPositionVector(xFactor, [0.5,0.5,0.5], [0,0,0], [-198,95,-110]);

    let eleven = new GraphicObj("virtual_eleven");
    await loadObject("./3dModels/covers/cover_1.obj", eleven);
    objList.push(eleven);
    setVertAndColBOforObj(eleven, gl);
    setUniformVariablesForObj(eleven, gl, program);
    loadTexture(gl, eleven, gl.TEXTURE8, 8, "virtual_eleven");
    setPositionVector(eleven, [0.5,0.5,0.5], [0,0,0], [-198,55,-110]);
}

export async function loadTV(objList, gl, program){
    let tvCase = new GraphicObj("tvCase");
    await loadObject("./3dModels/Fernseher/tv_case.obj", tvCase);
    objList.push(tvCase);
    setVertAndColBOforObj(tvCase, gl);
    setUniformVariablesForObj(tvCase, gl, program);
    loadTexture(gl, tvCase, gl.TEXTURE8, 8, "tv_case_uv");
    setPositionVector(tvCase, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let base_down = new GraphicObj("tv_controller_base_down");
    await loadObject("./3dModels/Fernseher/tv_controller_base_down.obj", base_down);
    objList.push(base_down);
    setVertAndColBOforObj(base_down, gl);
    setUniformVariablesForObj(base_down, gl, program);
    loadTexture(gl, base_down, gl.TEXTURE8, 8, "tv_controller_base_down");
    setPositionVector(base_down, [1.5,1.5,1.5], [0,210,0],[-5,10,-45]);

    let base_up = new GraphicObj("tv_controller_base_up");
    await loadObject("./3dModels/Fernseher/tv_controller_base_up.obj", base_up);
    objList.push(base_up);
    setVertAndColBOforObj(base_up, gl);
    setUniformVariablesForObj(base_up, gl, program);
    loadTexture(gl, base_up, gl.TEXTURE8, 8, "tv_controller_base_up");
    setPositionVector(base_up, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

   let controller_up = new GraphicObj("tv_controller_up");
    await loadObject("./3dModels/Fernseher/tv_controller_up.obj", controller_up);
    objList.push(controller_up);
    setVertAndColBOforObj(controller_up, gl);
    setUniformVariablesForObj(controller_up, gl, program);
    loadTexture(gl, controller_up, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(controller_up, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let controller_down = new GraphicObj("tv_controller_down");
    await loadObject("./3dModels/Fernseher/tv_controller_down.obj", controller_down);
    objList.push(controller_down);
    setVertAndColBOforObj(controller_down, gl);
    setUniformVariablesForObj(controller_down, gl, program);
    loadTexture(gl, controller_down, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(controller_down, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

   let foot1 = new GraphicObj("tv_foot");
    await loadObject("./3dModels/Fernseher/tv_foot.obj", foot1);
    objList.push(foot1);
    setVertAndColBOforObj(foot1, gl);
    setUniformVariablesForObj(foot1, gl, program);
    loadTexture(gl, foot1, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(foot1, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let foot2 = new GraphicObj("tv_foot");
    await loadObject("./3dModels/Fernseher/tv_foot.obj", foot2);
    objList.push(foot2);
    setVertAndColBOforObj(foot2, gl);
    setUniformVariablesForObj(foot2, gl, program);
    loadTexture(gl, foot2, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(foot2, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let foot3 = new GraphicObj("tv_foot");
    await loadObject("./3dModels/Fernseher/tv_foot.obj", foot3);
    objList.push(foot3);
    setVertAndColBOforObj(foot3, gl);
    setUniformVariablesForObj(foot3, gl, program);
    loadTexture(gl, foot3, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(foot3, [1.5,1.5,1.5],[0,210,0], [-5,10,-45]);

   let foot4 = new GraphicObj("tv_foot");
    await loadObject("./3dModels/Fernseher/tv_foot.obj", foot4);
    objList.push(foot4);
    setVertAndColBOforObj(foot4, gl);
    setUniformVariablesForObj(foot4, gl, program);
    loadTexture(gl, foot4, gl.TEXTURE8, 8, "tv_controller");
    setPositionVector(foot4, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let videoPanel = new GraphicObj("videoPanel");
    await loadObject("./3dModels/Fernseher/tv_video_panel.obj", videoPanel);
    objList.push(videoPanel);
    setVertAndColBOforObj(videoPanel, gl);
    setUniformVariablesForObj(videoPanel, gl, program);
    loadVideoTexture(gl, videoPanel, gl.TEXTURE8, 8, "screen",);
    setPositionVector(videoPanel, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);

    let backplate = new GraphicObj("backplate");
    await loadObject("./3dModels/Fernseher/tv_screen_backplate.obj", backplate);
    objList.push(backplate);
    setVertAndColBOforObj(backplate, gl);
    setUniformVariablesForObj(backplate, gl, program);
    loadTexture(gl, backplate, gl.TEXTURE8, 8, "screen");
    setPositionVector(backplate, [1.5,1.5,1.5], [0,210,0], [-5,10,-45]);
  
    let table = new GraphicObj("table");
    await loadObject("./3dModels/Fernseher/tv_table.obj", table);
    objList.push(table);
    setVertAndColBOforObj(table, gl);
    setUniformVariablesForObj(table, gl, program);
    loadTexture(gl, table, gl.TEXTURE8, 8, "beam");
    setPositionVector(table, [1.5,1.5,1.5], [0,30,0], [5,10,45]);
    
}



