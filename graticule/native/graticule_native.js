/**
 * Links the page's scene core epoch `epoch`, 0 for a new one, to the
 * core's `worker`, which takes its views' posts, and `port`, on which
 * the worker hands back the events of the layers grounds take: the
 * epoch's id, which a scene view and a ground post to. A worker that
 * replaces the epoch's is told again of each ground that takes a
 * layer's events.
 * @param {number} epoch
 * @param {Worker} worker
 * @param {MessagePort} port
 * @returns {number}
 */
export function fsw_core_link_web(epoch, worker, port) {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.fsw_core_link_web(epoch, worker, port);
    } catch(e) {
        __wbg_handle_catch(e);
    }
    return ret;
}

/**
 * Unlinks the page's scene core epoch `epoch`: its posts go nowhere.
 * @param {number} epoch
 */
export function fsw_core_unlink_web(epoch) {
    __wbg_call_guard();
    try {
        wasm.fsw_core_unlink_web(epoch);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

/**
 * Opens the shared device unless one is open. Resolves to 0, or to the
 * negated failure code with its message in `fsw_last_error_message`.
 * @returns {Promise<any>}
 */
export function fsw_device_open_web() {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.fsw_device_open_web();
    } catch(e) {
        __wbg_handle_catch(e);
    }
    return ret;
}

/**
 * The canvas a web presenter draws into, which the page places: the one
 * its create took.
 * @param {number} handle
 * @returns {HTMLCanvasElement | undefined}
 */
export function fsw_present_canvas_web(handle) {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.fsw_present_canvas_web(handle);
    } catch(e) {
        __wbg_handle_catch(e);
    }
    return ret;
}

/**
 * Opens the shared device unless one is open and makes a presenter on
 * `canvas`, of `width` by `height` pixels. Resolves to the presenter's handle,
 * or to the negated failure code with its message in
 * `fsw_last_error_message`.
 * @param {HTMLCanvasElement} canvas
 * @param {number} account
 * @param {number} width
 * @param {number} height
 * @returns {Promise<any>}
 */
export function fsw_present_create_web(canvas, account, width, height) {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.fsw_present_create_web(canvas, account, width, height);
    } catch(e) {
        __wbg_handle_catch(e);
    }
    return ret;
}

/**
 * Copies `bitmap`, an image the browser decoded, into the base level of
 * texture `texture` of `device` at its origin, its alpha premultiplied, with
 * no read back to the page: the image of an encoded picture. The texture is
 * of the bitmap's size, with the render target and copy usages.
 * Returns 0, or the status of the failure.
 * @param {bigint} device
 * @param {bigint} texture
 * @param {ImageBitmap} bitmap
 * @returns {number}
 */
export function fsw_texture_write_bitmap_web(device, texture, bitmap) {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.fsw_texture_write_bitmap_web(device, texture, bitmap);
    } catch(e) {
        __wbg_handle_catch(e);
    }
    return ret;
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_GPUTextureUsage_2be3434b336f7aff: function(arg0) {
            const ret = arg0.GPUTextureUsage;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_TRANSIENT_ATTACHMENT_16d51a166c666087: function(arg0) {
            const ret = arg0.TRANSIENT_ATTACHMENT;
            return isLikeNone(ret) ? Number.MAX_SAFE_INTEGER : (ret) >>> 0;
        },
        __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_c22311b1cc228e3a: function(arg0) {
            const ret = arg0 === null;
            return ret;
        },
        __wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_jsval_eq_38d7bfbe4cc84039: function(arg0, arg1) {
            const ret = arg0 === arg1;
            return ret;
        },
        __wbg___wbindgen_memory_17a1178bc3328ea3: function() {
            const ret = wasm.memory;
            return ret;
        },
        __wbg___wbindgen_number_get_934b640d0889af78: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64((arg0 >>> 0) + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_panic_error_0057a448c5707437: function(arg0) {
            const ret = new PanicError(arg0);
            return ret;
        },
        __wbg___wbindgen_rethrow_d953c34c2e20677f: function(arg0) {
            throw new WebAssembly.Exception(__wbindgen_wrapped_jstag, [arg0]);
        },
        __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new WebAssembly.Exception(__wbindgen_wrapped_jstag, [new Error(getStringFromWasm0(arg0, arg1))]);
        },
        __wbg__wbg_cb_unref_09736879a3f67559: function(arg0) {
            arg0._wbg_cb_unref();
        },
        __wbg_architecture_11e42c0765c46029: function(arg0, arg1) {
            const ret = arg1.architecture;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_at_f42d213ea39a1ea2: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_beginComputePass_f0b921ef87297dc9: function(arg0, arg1) {
            const ret = arg0.beginComputePass(arg1);
            return ret;
        },
        __wbg_beginRenderPass_da8a31a55986dcfa: function(arg0, arg1) {
            const ret = arg0.beginRenderPass(arg1);
            return ret;
        },
        __wbg_buffer_0eaa216bac6b8749: function(arg0) {
            const ret = arg0.buffer;
            return ret;
        },
        __wbg_buffer_aca05a93c046db1a: function(arg0) {
            const ret = arg0.buffer;
            return ret;
        },
        __wbg_call_40b008ba32f73991: function(arg0, arg1) {
            const ret = arg0.call(arg1);
            return ret;
        },
        __wbg_call_a410eb4b59ed5965: function(arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        },
        __wbg_call_fc92fee6137d452d: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.call(arg1, arg2, arg3);
            return ret;
        },
        __wbg_cancelAnimationFrame_c0d19c5f7cfd7aae: function(arg0, arg1) {
            arg0.cancelAnimationFrame(arg1);
        },
        __wbg_clearBuffer_c4fb998e9cac4b58: function(arg0, arg1, arg2, arg3) {
            arg0.clearBuffer(arg1, arg2, arg3);
        },
        __wbg_clearTimeout_47b22b02343bff5d: function(arg0) {
            clearTimeout(arg0);
        },
        __wbg_clearTimeout_caabc5f4f015d69f: function(arg0) {
            clearTimeout(arg0);
        },
        __wbg_configure_f64d528fbe38a68b: function(arg0, arg1) {
            arg0.configure(arg1);
        },
        __wbg_copyBufferToBuffer_0d90ee25d2389776: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.copyBufferToBuffer(arg1, arg2, arg3, arg4, arg5);
        },
        __wbg_copyBufferToTexture_26c2edc76003c9bb: function(arg0, arg1, arg2, arg3) {
            arg0.copyBufferToTexture(arg1, arg2, arg3);
        },
        __wbg_copyExternalImageToTexture_311502f94b108266: function(arg0, arg1, arg2, arg3) {
            arg0.copyExternalImageToTexture(arg1, arg2, arg3);
        },
        __wbg_copyTextureToBuffer_6c6c865c0da74327: function(arg0, arg1, arg2, arg3) {
            arg0.copyTextureToBuffer(arg1, arg2, arg3);
        },
        __wbg_copyTextureToTexture_1db269c5334bfa2a: function(arg0, arg1, arg2, arg3) {
            arg0.copyTextureToTexture(arg1, arg2, arg3);
        },
        __wbg_createBindGroupLayout_f042e7282f8a7949: function(arg0, arg1) {
            const ret = arg0.createBindGroupLayout(arg1);
            return ret;
        },
        __wbg_createBindGroup_6b5cb3887a9c8e15: function(arg0, arg1) {
            const ret = arg0.createBindGroup(arg1);
            return ret;
        },
        __wbg_createBuffer_6d7f2d19af331d76: function(arg0, arg1) {
            const ret = arg0.createBuffer(arg1);
            return ret;
        },
        __wbg_createCommandEncoder_103388263a46df53: function(arg0, arg1) {
            const ret = arg0.createCommandEncoder(arg1);
            return ret;
        },
        __wbg_createComputePipelineAsync_16f2ee7e22916e2a: function(arg0, arg1) {
            const ret = arg0.createComputePipelineAsync(arg1);
            return ret;
        },
        __wbg_createPipelineLayout_ea1252baf574fb36: function(arg0, arg1) {
            const ret = arg0.createPipelineLayout(arg1);
            return ret;
        },
        __wbg_createRenderBundleEncoder_c1757195b67d04f1: function(arg0, arg1) {
            const ret = arg0.createRenderBundleEncoder(arg1);
            return ret;
        },
        __wbg_createRenderPipelineAsync_7d12ae45e1c12ab6: function(arg0, arg1) {
            const ret = arg0.createRenderPipelineAsync(arg1);
            return ret;
        },
        __wbg_createSampler_b69be77bf587421b: function(arg0, arg1) {
            const ret = arg0.createSampler(arg1);
            return ret;
        },
        __wbg_createShaderModule_da46531d95d2c045: function(arg0, arg1) {
            const ret = arg0.createShaderModule(arg1);
            return ret;
        },
        __wbg_createTexture_58e52f84e2413fef: function(arg0, arg1) {
            const ret = arg0.createTexture(arg1);
            return ret;
        },
        __wbg_createView_4c1fe78e9304701e: function(arg0, arg1) {
            const ret = arg0.createView(arg1);
            return ret;
        },
        __wbg_data_c7e5e8500f1bca2f: function(arg0) {
            const ret = arg0.data;
            return ret;
        },
        __wbg_description_4919534f6bebb27b: function(arg0, arg1) {
            const ret = arg1.description;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_destroy_3b1a1d1860df54d1: function(arg0) {
            arg0.destroy();
        },
        __wbg_destroy_49cc3f7001280878: function(arg0) {
            arg0.destroy();
        },
        __wbg_destroy_4a4bee06d7798387: function(arg0) {
            arg0.destroy();
        },
        __wbg_destroy_84a04e3f570160f9: function(arg0) {
            arg0.destroy();
        },
        __wbg_dispatchWorkgroups_cba07c365140eb5e: function(arg0, arg1, arg2, arg3) {
            arg0.dispatchWorkgroups(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0);
        },
        __wbg_done_57e08d0be6e30c02: function(arg0) {
            const ret = arg0.done;
            return ret;
        },
        __wbg_drawIndexedIndirect_a10c838b3286be5a: function(arg0, arg1, arg2) {
            arg0.drawIndexedIndirect(arg1, arg2);
        },
        __wbg_drawIndexed_5dc935023ef2f8c8: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.drawIndexed(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5 >>> 0);
        },
        __wbg_draw_98b5240d15275b1e: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.draw(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_end_afc034c278da6992: function(arg0) {
            arg0.end();
        },
        __wbg_error_822f8917bdbe232c: function(arg0) {
            const ret = arg0.error;
            return ret;
        },
        __wbg_error_d1fc0193610e0e39: function(arg0) {
            console.error(arg0);
        },
        __wbg_executeBundles_052e4c3f6a080a52: function(arg0, arg1) {
            arg0.executeBundles(arg1);
        },
        __wbg_features_6aecb289880c51c6: function(arg0) {
            const ret = arg0.features;
            return ret;
        },
        __wbg_finish_a6a5fcabd70519ca: function(arg0) {
            const ret = arg0.finish();
            return ret;
        },
        __wbg_finish_df75943e0b894b3d: function(arg0) {
            const ret = arg0.finish();
            return ret;
        },
        __wbg_getContext_d93f904b714852ae: function(arg0, arg1, arg2) {
            const ret = arg0.getContext(getStringFromWasm0(arg1, arg2));
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_getCurrentTexture_9bec51bd141860be: function(arg0) {
            const ret = arg0.getCurrentTexture();
            return ret;
        },
        __wbg_getMappedRange_b8e5adb75e8691e6: function(arg0, arg1, arg2) {
            const ret = arg0.getMappedRange(arg1, arg2);
            return ret;
        },
        __wbg_getPreferredCanvasFormat_c60520f24f4f3fd3: function(arg0, arg1) {
            const ret = arg1.getPreferredCanvasFormat();
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_get_2080c49015e35254: function(arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        },
        __wbg_gpu_f3ed453e7190d138: function(arg0) {
            const ret = arg0.gpu;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_graticuleGpuCallback_a41a15d78c40df5a: function(arg0, arg1, arg2) {
            globalThis.graticuleGpuCallback(arg0 >>> 0, arg1 >>> 0, arg2 >>> 0);
        },
        __wbg_has_6b251c0252c897e3: function(arg0, arg1, arg2) {
            const ret = arg0.has(getStringFromWasm0(arg1, arg2));
            return ret;
        },
        __wbg_height_a587c99454238459: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_height_ac6f1c3f49c13fe2: function(arg0) {
            const ret = arg0.height;
            return ret;
        },
        __wbg_info_a404680f6b2d3ade: function(arg0) {
            const ret = arg0.info;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_inner_9d2cd38410bdd4a9: function(arg0, arg1, arg2) {
            const ret = arg0[getStringFromWasm0(arg1, arg2)];
            return ret;
        },
        __wbg_instanceof_ArrayBuffer_12cdaa4161423e6b: function(arg0) {
            let result;
            try {
                result = arg0 instanceof ArrayBuffer;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Error_74e3cca0c4a69161: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Error;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_OutOfMemoryError_03c1c6057516c36f: function(arg0) {
            let result;
            try {
                result = arg0 instanceof GPUOutOfMemoryError;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_RangeError_b87eeda22812b48b: function(arg0) {
            let result;
            try {
                result = arg0 instanceof RangeError;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_ValidationError_a4df57bf06e94dd7: function(arg0) {
            let result;
            try {
                result = arg0 instanceof GPUValidationError;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_5cf453f5639aa1a2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_WorkerGlobalScope_a8f1cd8c19b6daec: function(arg0) {
            let result;
            try {
                result = arg0 instanceof WorkerGlobalScope;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isFallbackAdapter_752ebe3901f8a2bc: function(arg0) {
            const ret = arg0.isFallbackAdapter;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg_languages_0b32c4aa72d6f0a7: function(arg0) {
            const ret = arg0.languages;
            return ret;
        },
        __wbg_languages_6102814e2a4f5511: function(arg0) {
            const ret = arg0.languages;
            return ret;
        },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_limits_5fc3a750c7bbe0ba: function(arg0) {
            const ret = arg0.limits;
            return ret;
        },
        __wbg_lost_da69770bb6c24813: function(arg0) {
            const ret = arg0.lost;
            return ret;
        },
        __wbg_mapAsync_77335807e184f65f: function(arg0, arg1, arg2, arg3) {
            const ret = arg0.mapAsync(arg1 >>> 0, arg2, arg3);
            return ret;
        },
        __wbg_message_b2ca4e17f04e9586: function(arg0, arg1) {
            const ret = arg1.message;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_message_f67604ed688d17d0: function(arg0, arg1) {
            const ret = arg1.message;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_name_d1fa514fdca6a975: function(arg0) {
            const ret = arg0.name;
            return ret;
        },
        __wbg_navigator_68d299ba45d222d6: function(arg0) {
            const ret = arg0.navigator;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_navigator_9641ab32fa612dd1: function(arg0) {
            const ret = arg0.navigator;
            return ret;
        },
        __wbg_navigator_c17f443a6fe5d38d: function(arg0) {
            const ret = arg0.navigator;
            return ret;
        },
        __wbg_new_13de428334042d26: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_new_a2eeb1f991f36b47: function(arg0) {
            const ret = new Uint32Array(arg0);
            return ret;
        },
        __wbg_new_aee8dbfc4a78b002: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_new_ba40181b3f24ac80: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined_______true_(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_cd4348290afae586: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_e470e961bc932a4e: function() {
            const ret = new MessageChannel();
            return ret;
        },
        __wbg_new_from_slice_b8daf545a41c6aa0: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_next_af5ac6a08bb0a717: function(arg0) {
            const ret = arg0.next();
            return ret;
        },
        __wbg_now_f1e5dd7ac884a292: function() {
            const ret = performance.now();
            return ret;
        },
        __wbg_now_f1eac9853f7abb2e: function() {
            const ret = performance.now();
            return ret;
        },
        __wbg_of_027eb15371aac932: function(arg0) {
            const ret = Array.of(arg0);
            return ret;
        },
        __wbg_onSubmittedWorkDone_15088db1a72366c1: function(arg0) {
            const ret = arg0.onSubmittedWorkDone();
            return ret;
        },
        __wbg_parse_c3f72b5a24f83c01: function(arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_port1_105b6d1f3fe19858: function(arg0) {
            const ret = arg0.port1;
            return ret;
        },
        __wbg_port2_f61f2ada3754072f: function(arg0) {
            const ret = arg0.port2;
            return ret;
        },
        __wbg_postMessage_9a303b2afa1653a5: function(arg0, arg1) {
            arg0.postMessage(arg1);
        },
        __wbg_postMessage_bd2251942b5b5242: function(arg0, arg1, arg2) {
            arg0.postMessage(arg1, arg2);
        },
        __wbg_preventDefault_75a709af71c8e9a5: function(arg0) {
            arg0.preventDefault();
        },
        __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_push_c9f4893fc209f768: function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        },
        __wbg_queueMicrotask_1e8503a8a690f0a3: function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        },
        __wbg_queueMicrotask_4a1a4d8dd332373b: function(arg0) {
            queueMicrotask(arg0);
        },
        __wbg_queue_2048263ea7a9e77f: function(arg0) {
            const ret = arg0.queue;
            return ret;
        },
        __wbg_reason_5e1d02e099279f3e: function(arg0, arg1) {
            const ret = arg1.reason;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_reason_cf4fe944bc5b4f89: function(arg0, arg1) {
            const ret = arg1.reason;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_requestAdapter_9941f24d06190817: function(arg0, arg1) {
            const ret = arg0.requestAdapter(arg1);
            return ret;
        },
        __wbg_requestAnimationFrame_9ba49d36a19ca83c: function(arg0, arg1) {
            const ret = arg0.requestAnimationFrame(arg1);
            return ret;
        },
        __wbg_requestDevice_a48897b1f51be608: function(arg0, arg1) {
            const ret = arg0.requestDevice(arg1);
            return ret;
        },
        __wbg_resolve_dbf78ab4942478b0: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_self_9c0fff13ad23b4cb: function() {
            const ret = self.self;
            return ret;
        },
        __wbg_setBindGroup_40e3a74895176019: function(arg0, arg1, arg2) {
            arg0.setBindGroup(arg1 >>> 0, arg2);
        },
        __wbg_setBindGroup_e7122d81e9b2a030: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.setBindGroup(arg1 >>> 0, arg2, arg3, arg4 >>> 0, arg5 >>> 0);
        },
        __wbg_setIndexBuffer_cd5ef6cf41410d0c: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setIndexBuffer(arg1, arg2, arg3, arg4);
        },
        __wbg_setPipeline_33f39660fbf54362: function(arg0, arg1) {
            arg0.setPipeline(arg1);
        },
        __wbg_setScissorRect_da80d1215fd0ba6a: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setScissorRect(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
        },
        __wbg_setStencilReference_c609e3c8ad52b71e: function(arg0, arg1) {
            arg0.setStencilReference(arg1 >>> 0);
        },
        __wbg_setTimeout_30e8d1d5eb417871: function(arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        },
        __wbg_setTimeout_5cd01f062ca8065a: function(arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        },
        __wbg_setTimeout_7c4f4d9d9eae8130: function(arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        },
        __wbg_setVertexBuffer_218ea0669e11a365: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.setVertexBuffer(arg1 >>> 0, arg2, arg3, arg4);
        },
        __wbg_setViewport_1e6dc44a832fdc05: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
            arg0.setViewport(arg1, arg2, arg3, arg4, arg5, arg6);
        },
        __wbg_set_2793479888329cb6: function(arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        },
        __wbg_set_aspect_7c0cd7184a0e090f: function(arg0, arg1, arg2) {
            arg0.aspect = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_buffer_96b7e7347c2e85df: function(arg0, arg1) {
            arg0.buffer = arg1;
        },
        __wbg_set_bytesPerRow_452e7bcea41e0384: function(arg0, arg1) {
            arg0.bytesPerRow = arg1 >>> 0;
        },
        __wbg_set_depthOrArrayLayers_039f301a04bf393f: function(arg0, arg1) {
            arg0.depthOrArrayLayers = arg1 >>> 0;
        },
        __wbg_set_device_fde97295025aabb3: function(arg0, arg1) {
            arg0.device = arg1;
        },
        __wbg_set_feb3714f475485ba: function(arg0, arg1, arg2) {
            arg0.set(getArrayU8FromWasm0(arg1, arg2));
        },
        __wbg_set_height_1213d71788fdf0c6: function(arg0, arg1) {
            arg0.height = arg1 >>> 0;
        },
        __wbg_set_height_ae0610d318c3428c: function(arg0, arg1) {
            arg0.height = arg1 >>> 0;
        },
        __wbg_set_label_d18ca22d76c83136: function(arg0, arg1, arg2) {
            arg0.label = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_layout_093e7ac7a01e166d: function(arg0, arg1) {
            arg0.layout = arg1;
        },
        __wbg_set_mipLevel_77d778243383a501: function(arg0, arg1) {
            arg0.mipLevel = arg1 >>> 0;
        },
        __wbg_set_module_2bcb6aa8f0af3854: function(arg0, arg1) {
            arg0.module = arg1;
        },
        __wbg_set_offset_db568d53138da13d: function(arg0, arg1) {
            arg0.offset = arg1;
        },
        __wbg_set_onmessage_5e09c5c5df17fb8b: function(arg0, arg1) {
            arg0.onmessage = arg1;
        },
        __wbg_set_onmessage_a55ce321eb88dc1f: function(arg0, arg1) {
            arg0.onmessage = arg1;
        },
        __wbg_set_onuncapturederror_429888c56a080342: function(arg0, arg1) {
            arg0.onuncapturederror = arg1;
        },
        __wbg_set_querySet_9e4a1e8b40df769d: function(arg0, arg1) {
            arg0.querySet = arg1;
        },
        __wbg_set_resolveTarget_e8721f17a3e44c3b: function(arg0, arg1) {
            arg0.resolveTarget = arg1;
        },
        __wbg_set_resource_3c8db2a8dd06be49: function(arg0, arg1) {
            arg0.resource = arg1;
        },
        __wbg_set_rowsPerImage_9488663588e25731: function(arg0, arg1) {
            arg0.rowsPerImage = arg1 >>> 0;
        },
        __wbg_set_size_1f06ae2a7cc40d72: function(arg0, arg1) {
            arg0.size = arg1;
        },
        __wbg_set_source_ab9f6b795d39ef7e: function(arg0, arg1) {
            arg0.source = arg1;
        },
        __wbg_set_texture_3259d8a4018eab29: function(arg0, arg1) {
            arg0.texture = arg1;
        },
        __wbg_set_view_2bc751df788eaea2: function(arg0, arg1) {
            arg0.view = arg1;
        },
        __wbg_set_width_0c8e693f335e2c76: function(arg0, arg1) {
            arg0.width = arg1 >>> 0;
        },
        __wbg_set_width_5f89a551b5472887: function(arg0, arg1) {
            arg0.width = arg1 >>> 0;
        },
        __wbg_set_x_2664ac0941309eb8: function(arg0, arg1) {
            arg0.x = arg1 >>> 0;
        },
        __wbg_set_y_7e3a2fd7dae76537: function(arg0, arg1) {
            arg0.y = arg1 >>> 0;
        },
        __wbg_set_z_41f320da39643260: function(arg0, arg1) {
            arg0.z = arg1 >>> 0;
        },
        __wbg_slice_7a56fc2e93247e7f: function(arg0, arg1, arg2) {
            const ret = arg0.slice(arg1, arg2);
            return ret;
        },
        __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
            const ret = typeof globalThis === 'undefined' ? undefined : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
            const ret = typeof global === 'undefined' ? undefined : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_53bb20457401453d: function() {
            const ret = typeof self === 'undefined' ? undefined : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
            const ret = typeof window === 'undefined' ? undefined : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_submit_e759cc37e47589aa: function(arg0, arg1, arg2) {
            var v0 = getArrayJsValueFromWasm0(arg1, arg2);
            wasm.__wbindgen_free(arg1, arg2 * 4, 4);
            arg0.submit(v0);
        },
        __wbg_then_22c511d9cba8018e: function(arg0, arg1, arg2) {
            arg0.then(arg1, arg2);
        },
        __wbg_then_656f253a5dd7d8ea: function(arg0, arg1, arg2) {
            const ret = arg0.then(arg1, arg2);
            return ret;
        },
        __wbg_then_e3f7f2d365708be8: function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        },
        __wbg_transfer_98196fabf8c5c0f6: function(arg0, arg1) {
            const ret = arg0.transfer(arg1 >>> 0);
            return ret;
        },
        __wbg_unconfigure_ffbf9636a05122df: function(arg0) {
            arg0.unconfigure();
        },
        __wbg_unmap_e70e9d966b9d621c: function(arg0) {
            arg0.unmap();
        },
        __wbg_value_e0f328965e184931: function(arg0) {
            const ret = arg0.value;
            return ret;
        },
        __wbg_values_f8eed8e0cb938370: function(arg0) {
            const ret = arg0.values();
            return ret;
        },
        __wbg_vendor_8833ba98a2f19264: function(arg0, arg1) {
            const ret = arg1.vendor;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_warn_228ff2257384d295: function(arg0) {
            console.warn(arg0);
        },
        __wbg_width_babc5dc7654771b1: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_width_f84552448726a9a9: function(arg0) {
            const ret = arg0.width;
            return ret;
        },
        __wbg_window_341aeb51e06c5daf: function() {
            const ret = window.window;
            return ret;
        },
        __wbg_writeBuffer_ca429fffca5fa38f: function(arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.writeBuffer(arg1, arg2, arg3, arg4, arg5);
        },
        __wbg_writeTexture_2c67c836a703c009: function(arg0, arg1, arg2, arg3, arg4) {
            arg0.writeTexture(arg1, arg2, arg3, arg4);
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 203, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 216, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___wasm_bindgen_b4f8b04e76e32157___JsValue__core_71f0fe288c53e798___result__Result_____wasm_bindgen_b4f8b04e76e32157___JsError___true_);
            return ret;
        },
        __wbindgen_generic_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [F64], shim_idx: 314, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___f64______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("MessageEvent")], shim_idx: 203, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true__10);
            return ret;
        },
        __wbindgen_generic_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 111, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke_______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000006: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000007: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U8)) -> NamedExternref("Uint8Array")`.
            const ret = getArrayU8FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000008: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
        __wbindgen_jstag: WebAssembly.JSTag,
        __wbindgen_wrapped_jstag: __wbindgen_wrapped_jstag,
    };
    return {
        __proto__: null,
        "./graticule_native_bg.js": import0,
    };
}

const __wbindgen_wrapped_jstag = new WebAssembly.Tag({ parameters: ['externref'] });


let __wbg_terminated_addr;
let __wbg_called_abort = false;
function __wbg_call_abort_hook() {
    __wbg_called_abort = true;
    try {
        const idx = getInt32ArrayMemory0()[wasm.__abort_handler.value / 4];
        if (idx) wasm.__wbindgen_export.get(idx)();
    } catch(_) {}
}

function __wbg_handle_catch(e) {
    if (e instanceof WebAssembly.Exception && e.is(__wbindgen_wrapped_jstag)) {
        throw e.getArg(__wbindgen_wrapped_jstag, 0);
    }
    getInt32ArrayMemory0()[__wbg_terminated_addr] = 1;
    __wbg_call_abort_hook();
    throw e;
}


function __wbg_call_guard() {
    __wbg_terminated_addr ??= wasm.__instance_terminated.value / 4;
    const flag = getInt32ArrayMemory0()[__wbg_terminated_addr];
    if (flag) {
        if (!__wbg_called_abort) {
            __wbg_call_abort_hook();
        }throw new Error('Module terminated');
    }
}
function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke_______true_(arg0, arg1) {
    __wbg_call_guard();
    try {
        wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke_______true_(arg0, arg1);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true_(arg0, arg1, arg2) {
    __wbg_call_guard();
    try {
        wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true_(arg0, arg1, arg2);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true__10(arg0, arg1, arg2) {
    __wbg_call_guard();
    try {
        wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___web_sys_d190f7050b134c0___features__gen_MessageEvent__MessageEvent______true__10(arg0, arg1, arg2);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___wasm_bindgen_b4f8b04e76e32157___JsValue__core_71f0fe288c53e798___result__Result_____wasm_bindgen_b4f8b04e76e32157___JsError___true_(arg0, arg1, arg2) {
    let ret;
    __wbg_call_guard();
    try {
        ret = wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___wasm_bindgen_b4f8b04e76e32157___JsValue__core_71f0fe288c53e798___result__Result_____wasm_bindgen_b4f8b04e76e32157___JsError___true_(arg0, arg1, arg2);
    } catch(e) {
        __wbg_handle_catch(e);
    }
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined_______true_(arg0, arg1, arg2, arg3) {
    __wbg_call_guard();
    try {
        wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined___js_sys_2033769c3bfd3c7f___Function_fn_wasm_bindgen_b4f8b04e76e32157___JsValue_____wasm_bindgen_b4f8b04e76e32157___sys__Undefined_______true_(arg0, arg1, arg2, arg3);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

function wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___f64______true_(arg0, arg1, arg2) {
    __wbg_call_guard();
    try {
        wasm.wasm_bindgen_b4f8b04e76e32157___convert__closures_____invoke___f64______true_(arg0, arg1, arg2);
    } catch(e) {
        __wbg_handle_catch(e);
    }
}

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

function debugString(val) {
    switch (typeof val) {
        // primitive types
        case 'number':
        case 'boolean':
        case 'undefined':
        return `${val}`;
        case 'string':
        return JSON.stringify(val);
        case 'bigint':
        return `${val}n`;
        case 'symbol':
        return val.description !== undefined
            ? `Symbol(${val.description})`
            : 'Symbol';
        case 'function':
        return typeof val.name === 'string' && val.name !== ''
            ? `Function(${val.name})`
            : 'Function';
        case 'object': {
            if (val === null) {
                return 'null';
            }
            // objects
            if (Array.isArray(val)) {
                return '[' + Array.from(val, debugString).join(', ') + ']';
            }
            // errors
            if (val instanceof Error) {
                return `${val.name}: ${val.message}\n${val.stack}`;
            }

            const toStringOutput = toString.call(val);
            // Test for built-in
            const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];

            // Failed to match the standard '[object ClassName]'
            if (className === undefined) {
                return toStringOutput;
            }
            if (className === 'Object') {
                // we're a user defined class or Object
                // JSON.stringify avoids problems with cycles, and is generally much
                // easier than looping through ownProperties of `val`.
                try {
                    return 'Object(' + JSON.stringify(val) + ')';
                } catch (_) {
                    return 'Object';
                }
            }
            // TODO we could test for more things here, like `Set`s and `Map`s.
            return className;
        }
        // Per MDN: 'This list of values is exhaustive.'
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#description
    }
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedInt32ArrayMemory0 = null;
function getInt32ArrayMemory0() {
    if (cachedInt32ArrayMemory0 === null || cachedInt32ArrayMemory0.byteLength === 0) {
        cachedInt32ArrayMemory0 = new Int32Array(wasm.memory.buffer);
    }
    return cachedInt32ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_destroy_closure(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

class PanicError extends Error {}
Object.defineProperty(PanicError.prototype, 'name', {
    value: 'PanicError',
});

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedInt32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('graticule_native_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
