"use Strict";

/**
 * This class represents a container for shaders of a specific shader program.
 * It contains the respective shader text as well as the ready-to-link shader object.
 */
export default class ShaderObj {
    #mName;
    #mVertexText;
    #mFragmentText;
    #mVertexShader;
    #mFragmenShader;

    /**
     * Creates a new shader program container object.
     * @param {String} name     the shader object's name. 
     */
    constructor(name){
        this.setName(name);
    }

    /**
     * Setter for the shader program container object name.
     * @param {String} name 
     */
    setName(name){
        this.#mName = name;
    }
    /**
     * Getter for the shader program container object name.
     * @returns {String}
     */
    getName(){
        return this.#mName;
    }

    /**
     * Setter for the vertex shader text.
     * @param {String} text     the vertex shader text.
     */
    setVertexText(text){
        this.#mVertexText = text;
    }
    /**
     * Getter for the vertex shader text.
     * @returns {String}
     */
    getVertexText(){
        return this.#mVertexText;
    }

    /**
     * Setter for the fragment shader text.
     * @param {String} text     the fragment shader text.
     */
    setFragmentText(text){
        this.#mFragmentText = text;
    }
    /**
     * Getter for the fragment shader text.
     * @returns {String}
     */
    getFragmentText(){
        return this.#mFragmentText;
    }

    /**
     * Setter for the compiled vertex shader object.
     * @param {*} shader 
     */
    setVerTexShader(shader){
        this.#mVertexShader = shader;
    }
    /**
     * Getter for the compiled vertex shader object.
     * @returns {*}
     */
    getVertexShader(){
        return this.#mVertexShader;
    }

    /**
     * Setter for the compiled fragment shader object.
     * @param {*} shader 
     */
    setFragmentShader(shader){
        this.#mFragmenShader = shader;
    }
    /**
     * Getter for the compiled fragment shader object.
     * @returns {*}
     */
    getFragmentShader(){
        return this.#mFragmenShader;
    }
}