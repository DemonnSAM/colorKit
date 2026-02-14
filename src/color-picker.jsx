import React,{useState} from "react";
import {hexToRgb , rgbToHsl, hexToHsl} from "./utils/colorConversions";

function ColorPicker() {

    const [color,setColor] = useState('#FFFFFF');

    const rgb = hexToRgb(color);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const hslFromHex = hexToHsl(color);

    return (
        <div className="color-container">
            <div className="color-panel">
                <div className="color-panel-inner">
                    <div className="color-display">
                        <div className="color-display-swatch" style={{backgroundColor:color}}>
                            <span className="color-display-swatch-hex" style={{color:'#0a0a0a'}}>{color}</span>
                            <span className="color-display-swatch-rgb" style={{color:'#0a0a0a'}}>rgb({rgb.r}, {rgb.g}, {rgb.b})</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <label>Select a color: </label>
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            
            <h2 className="section-heading">Color Formats</h2>

            <div className="color-format-grid">
                <button className="format-card">
                    <div className="format-card-info">
                        <span className="format-card-label">HEX</span>
                        <span className="format-card-value">{color}</span>
                    </div>
                    <div className="format-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                    </div>
                </button>
                <button className="format-card">
                    <div className="format-card-info">
                        <span className="format-card-label">RGB</span>
                        <span className="format-card-value">{`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}</span>
                    </div>
                    <div className="format-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                    </div>
                </button>                
                <button className="format-card">
                    <div className="format-card-info">
                        <span className="format-card-label">HSL</span>
                        <span className="format-card-value">{`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`}</span>
                    </div>
                    <div className="format-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                    </div>
                </button>
            </div>

            
        </div>
    );
}

export default ColorPicker;
