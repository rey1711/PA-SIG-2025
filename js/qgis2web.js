
/* === KEEP ORIGINAL QGIS2WEB LOGIC ENTIRELY === */
var highlightLayer;
function highlightFeature(e) {
    highlightLayer = e.target;

    if (e.target.feature.geometry.type === 'LineString' || e.target.feature.geometry.type === 'MultiLineString') {
        highlightLayer.setStyle({
        color: '#ffff00',
        });
    } else {
        highlightLayer.setStyle({
        fillColor: '#ffff00',
        fillOpacity: 1
        });
    }
}
var map = L.map('map', {
    zoomControl:false, maxZoom:28, minZoom:1
}).fitBounds([[-7.878620796002938,106.12942518376498],[-5.906967701376548,110.02225705379531]]);
var hash = new L.Hash(map);
map.attributionControl.setPrefix('<a href="https://github.com/tomchadwin/qgis2web" target="_blank">qgis2web</a> &middot; <a href="https://leafletjs.com" title="A JS library for interactive maps">Leaflet</a> &middot; <a href="https://qgis.org">QGIS</a>');
var autolinker = new Autolinker({truncate: {length: 30, location: 'smart'}});
// remove popup's row if "visible-with-data"
function removeEmptyRowsFromPopupContent(content, feature) {
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    var rows = tempDiv.querySelectorAll('tr');
    for (var i = 0; i < rows.length; i++) {
        var td = rows[i].querySelector('td.visible-with-data');
        var key = td ? td.id : '';
        if (td && td.classList.contains('visible-with-data') && feature.properties[key] == null) {
            rows[i].parentNode.removeChild(rows[i]);
        }
    }
    return tempDiv.innerHTML;
}
// add class to format popup if it contains media
function addClassToPopupIfMedia(content, popup) {
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    if (tempDiv.querySelector('td img')) {
        popup._contentNode.classList.add('media');
            // Delay to force the redraw
            setTimeout(function() {
                popup.update();
            }, 10);
    } else {
        popup._contentNode.classList.remove('media');
    }
}
var zoomControl = L.control.zoom({
    position: 'topleft'
}).addTo(map);
var bounds_group = new L.featureGroup([]);
function setBounds() {
}
map.createPane('pane_OpenStreetMap_0');
map.getPane('pane_OpenStreetMap_0').style.zIndex = 400;
var layer_OpenStreetMap_0 = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    pane: 'pane_OpenStreetMap_0',
    opacity: 1.0,
    attribution: '',
    minZoom: 1,
    maxZoom: 28,
    minNativeZoom: 0,
    maxNativeZoom: 19
});
layer_OpenStreetMap_0;
map.addLayer(layer_OpenStreetMap_0);
function pop_ProvinsiJawaBarat_1(feature, layer) {
    layer.on({
        mouseout: function(e) {
            for (var i in e.target._eventParents) {
                if (typeof e.target._eventParents[i].resetStyle === 'function') {
                    e.target._eventParents[i].resetStyle(e.target);
                }
            }
        },
        mouseover: highlightFeature,
    });
    var popupContent = '<table>\
            <tr>\
                <td colspan="2">' + (feature.properties['GID_2'] !== null ? autolinker.link(String(feature.properties['GID_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['GID_0'] !== null ? autolinker.link(String(feature.properties['GID_0']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">COUNTRY</th>\
                <td class="visible-with-data" id="COUNTRY">' + (feature.properties['COUNTRY'] !== null ? autolinker.link(String(feature.properties['COUNTRY']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['GID_1'] !== null ? autolinker.link(String(feature.properties['GID_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">NAME_1</th>\
                <td class="visible-with-data" id="NAME_1">' + (feature.properties['NAME_1'] !== null ? autolinker.link(String(feature.properties['NAME_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['NL_NAME_1'] !== null ? autolinker.link(String(feature.properties['NL_NAME_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['NAME_2'] !== null ? autolinker.link(String(feature.properties['NAME_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['VARNAME_2'] !== null ? autolinker.link(String(feature.properties['VARNAME_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">NL_NAME_2</th>\
                <td class="visible-with-data" id="NL_NAME_2">' + (feature.properties['NL_NAME_2'] !== null ? autolinker.link(String(feature.properties['NL_NAME_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['TYPE_2'] !== null ? autolinker.link(String(feature.properties['TYPE_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['ENGTYPE_2'] !== null ? autolinker.link(String(feature.properties['ENGTYPE_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['CC_2'] !== null ? autolinker.link(String(feature.properties['CC_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['HASC_2'] !== null ? autolinker.link(String(feature.properties['HASC_2']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
        </table>';
    var content = removeEmptyRowsFromPopupContent(popupContent, feature);
    layer.on('popupopen', function(e) {
        addClassToPopupIfMedia(content, e.popup);
    });
    layer.bindPopup(content, { maxHeight: 400 });
}

function style_ProvinsiJawaBarat_1_0(feature) {
    switch(String(feature.properties['NAME_2'])) {
        case 'Bandung':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(255,0,40,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Bandung Barat':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(253,38,34,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Banjar':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(252,76,28,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Bekasi':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(250,113,22,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Bogor':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(248,151,16,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Ciamis':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(247,189,10,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Cianjur':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(245,227,4,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Cimahi':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(244,247,1,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Cirebon':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(243,214,6,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Depok':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(242,181,11,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Garut':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(240,148,15,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Indramayu':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(239,115,20,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Karawang':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(238,82,25,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Bandung':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(237,49,30,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Bekasi':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(225,47,48,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Bogor':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(201,77,81,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Cirebon':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(178,107,113,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Sukabumi':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(154,137,145,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kota Tasikmalaya':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(130,167,178,0.6823529411764706)',
        interactive: true,
    }
            break;
        case 'Kuningan':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(107,197,210,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Majalengka':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(83,227,242,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Purwakarta':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(97,208,245,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Subang':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(123,173,238,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Sukabumi':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(150,139,230,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Sumedang':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(176,104,223,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Tasikmalaya':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(202,69,216,0.6784313725490196)',
        interactive: true,
    }
            break;
        case 'Waduk Cirata':
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(229,35,208,0.6784313725490196)',
        interactive: true,
    }
            break;
        default:
            return {
        pane: 'pane_ProvinsiJawaBarat_1',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(255,0,201,0.6784313725490196)',
        interactive: true,
    }
            break;
    }
}
map.createPane('pane_ProvinsiJawaBarat_1');
map.getPane('pane_ProvinsiJawaBarat_1').style.zIndex = 401;
map.getPane('pane_ProvinsiJawaBarat_1').style['mix-blend-mode'] = 'normal';
var layer_ProvinsiJawaBarat_1 = new L.geoJson(json_ProvinsiJawaBarat_1, {
    attribution: '',
    interactive: true,
    dataVar: 'json_ProvinsiJawaBarat_1',
    layerName: 'layer_ProvinsiJawaBarat_1',
    pane: 'pane_ProvinsiJawaBarat_1',
    onEachFeature: pop_ProvinsiJawaBarat_1,
    style: style_ProvinsiJawaBarat_1_0,
});
bounds_group.addLayer(layer_ProvinsiJawaBarat_1);
map.addLayer(layer_ProvinsiJawaBarat_1);
function pop_buffer_2(feature, layer) {
    layer.on({
        mouseout: function(e) {
            for (var i in e.target._eventParents) {
                if (typeof e.target._eventParents[i].resetStyle === 'function') {
                    e.target._eventParents[i].resetStyle(e.target);
                }
            }
        },
        mouseover: highlightFeature,
    });
    var popupContent = '<table>\
            <tr>\
                <th scope="row">Nama</th>\
                <td class="visible-with-data" id="Nama">' + (feature.properties['Nama'] !== null ? autolinker.link(String(feature.properties['Nama']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Alamat</th>\
                <td class="visible-with-data" id="Alamat">' + (feature.properties['Alamat'] !== null ? autolinker.link(String(feature.properties['Alamat']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Kecamatan</th>\
                <td class="visible-with-data" id="Kecamatan">' + (feature.properties['Kecamatan'] !== null ? autolinker.link(String(feature.properties['Kecamatan']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Kabupaten/Kota</th>\
                <td class="visible-with-data" id="Kabupaten/Kota">' + (feature.properties['Kabupaten/Kota'] !== null ? autolinker.link(String(feature.properties['Kabupaten/Kota']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Provinsi</th>\
                <td class="visible-with-data" id="Provinsi">' + (feature.properties['Provinsi'] !== null ? autolinker.link(String(feature.properties['Provinsi']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['Longitude'] !== null ? autolinker.link(String(feature.properties['Longitude']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['Latitude'] !== null ? autolinker.link(String(feature.properties['Latitude']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['layer'] !== null ? autolinker.link(String(feature.properties['layer']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['path'] !== null ? autolinker.link(String(feature.properties['path']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
        </table>';
    var content = removeEmptyRowsFromPopupContent(popupContent, feature);
    layer.on('popupopen', function(e) {
        addClassToPopupIfMedia(content, e.popup);
    });
    layer.bindPopup(content, { maxHeight: 400 });
}

function style_buffer_2_0() {
    return {
        pane: 'pane_buffer_2',
        opacity: 1,
        color: 'rgba(35,35,35,1.0)',
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.0, 
        fill: true,
        fillOpacity: 1,
        fillColor: 'rgba(48,227,0,1.0)',
        interactive: true,
    }
}
map.createPane('pane_buffer_2');
map.getPane('pane_buffer_2').style.zIndex = 402;
map.getPane('pane_buffer_2').style['mix-blend-mode'] = 'normal';
var layer_buffer_2 = new L.geoJson(json_buffer_2, {
    attribution: '',
    interactive: true,
    dataVar: 'json_buffer_2',
    layerName: 'layer_buffer_2',
    pane: 'pane_buffer_2',
    onEachFeature: pop_buffer_2,
    style: style_buffer_2_0,
});
bounds_group.addLayer(layer_buffer_2);
map.addLayer(layer_buffer_2);
function pop_Titik_bank_sampah_3(feature, layer) {
    layer.on({
        mouseout: function(e) {
            for (var i in e.target._eventParents) {
                if (typeof e.target._eventParents[i].resetStyle === 'function') {
                    e.target._eventParents[i].resetStyle(e.target);
                }
            }
        },
        mouseover: highlightFeature,
    });
    var popupContent = '<table>\
            <tr>\
                <th scope="row">Nama</th>\
                <td class="visible-with-data" id="Nama">' + (feature.properties['Nama'] !== null ? autolinker.link(String(feature.properties['Nama']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Alamat</th>\
                <td class="visible-with-data" id="Alamat">' + (feature.properties['Alamat'] !== null ? autolinker.link(String(feature.properties['Alamat']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Kecamatan</th>\
                <td class="visible-with-data" id="Kecamatan">' + (feature.properties['Kecamatan'] !== null ? autolinker.link(String(feature.properties['Kecamatan']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Kabupaten/Kota</th>\
                <td class="visible-with-data" id="Kabupaten/Kota">' + (feature.properties['Kabupaten/Kota'] !== null ? autolinker.link(String(feature.properties['Kabupaten/Kota']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">Provinsi</th>\
                <td class="visible-with-data" id="Provinsi">' + (feature.properties['Provinsi'] !== null ? autolinker.link(String(feature.properties['Provinsi']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['Longitude'] !== null ? autolinker.link(String(feature.properties['Longitude']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['Latitude'] !== null ? autolinker.link(String(feature.properties['Latitude']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['layer'] !== null ? autolinker.link(String(feature.properties['layer']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['path'] !== null ? autolinker.link(String(feature.properties['path']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
        </table>';
    var content = removeEmptyRowsFromPopupContent(popupContent, feature);
    layer.on('popupopen', function(e) {
        addClassToPopupIfMedia(content, e.popup);
    });
    layer.bindPopup(content, { maxHeight: 400 });
}

function style_Titik_bank_sampah_3_0() {
    return {
        pane: 'pane_Titik_bank_sampah_3',
rotationAngle: 0.0,
rotationOrigin: 'center center',
icon: L.icon({
    iconUrl: 'markers/Titik_bank_sampah_3.svg',
    iconSize: [19.0, 19.0]
}),
        interactive: true,
    }
}
map.createPane('pane_Titik_bank_sampah_3');
map.getPane('pane_Titik_bank_sampah_3').style.zIndex = 403;
map.getPane('pane_Titik_bank_sampah_3').style['mix-blend-mode'] = 'normal';
var layer_Titik_bank_sampah_3 = new L.geoJson(json_Titik_bank_sampah_3, {
    attribution: '',
    interactive: true,
    dataVar: 'json_Titik_bank_sampah_3',
    layerName: 'layer_Titik_bank_sampah_3',
    pane: 'pane_Titik_bank_sampah_3',
    onEachFeature: pop_Titik_bank_sampah_3,
    pointToLayer: function (feature, latlng) {
        var context = {
            feature: feature,
            variables: {}
        };
        return L.marker(latlng, style_Titik_bank_sampah_3_0(feature));
    },
});
var cluster_Titik_bank_sampah_3 = new L.MarkerClusterGroup({showCoverageOnHover: false,
    spiderfyDistanceMultiplier: 2});
cluster_Titik_bank_sampah_3.addLayer(layer_Titik_bank_sampah_3);

bounds_group.addLayer(layer_Titik_bank_sampah_3);
cluster_Titik_bank_sampah_3.addTo(map);
function pop_JaringanJalan_4(feature, layer) {
    layer.on({
        mouseout: function(e) {
            for (var i in e.target._eventParents) {
                if (typeof e.target._eventParents[i].resetStyle === 'function') {
                    e.target._eventParents[i].resetStyle(e.target);
                }
            }
        },
        mouseover: highlightFeature,
    });
    var popupContent = '<table>\
            <tr>\
                <td colspan="2">' + (feature.properties['objectid_1'] !== null ? autolinker.link(String(feature.properties['objectid_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['objectid'] !== null ? autolinker.link(String(feature.properties['objectid']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['no_ruas'] !== null ? autolinker.link(String(feature.properties['no_ruas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['sufix'] !== null ? autolinker.link(String(feature.properties['sufix']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">nama_ruas</th>\
                <td class="visible-with-data" id="nama_ruas">' + (feature.properties['nama_ruas'] !== null ? autolinker.link(String(feature.properties['nama_ruas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['panjang_ru'] !== null ? autolinker.link(String(feature.properties['panjang_ru']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['id_ruas'] !== null ? autolinker.link(String(feature.properties['id_ruas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['pjng_ruas'] !== null ? autolinker.link(String(feature.properties['pjng_ruas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['shape_leng'] !== null ? autolinker.link(String(feature.properties['shape_leng']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kl_dat_das'] !== null ? autolinker.link(String(feature.properties['kl_dat_das']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['nm_ruas'] !== null ? autolinker.link(String(feature.properties['nm_ruas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">thn_data</th>\
                <td class="visible-with-data" id="thn_data">' + (feature.properties['thn_data'] !== null ? autolinker.link(String(feature.properties['thn_data']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">status</th>\
                <td class="visible-with-data" id="status">' + (feature.properties['status'] !== null ? autolinker.link(String(feature.properties['status']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">fungsi</th>\
                <td class="visible-with-data" id="fungsi">' + (feature.properties['fungsi'] !== null ? autolinker.link(String(feature.properties['fungsi']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['mendukung'] !== null ? autolinker.link(String(feature.properties['mendukung']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['ura_dukung'] !== null ? autolinker.link(String(feature.properties['ura_dukung']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kd_bd_pu'] !== null ? autolinker.link(String(feature.properties['kd_bd_pu']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kd_jns_inf'] !== null ? autolinker.link(String(feature.properties['kd_jns_inf']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kd_inf'] !== null ? autolinker.link(String(feature.properties['kd_inf']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">propinsi</th>\
                <td class="visible-with-data" id="propinsi">' + (feature.properties['propinsi'] !== null ? autolinker.link(String(feature.properties['propinsi']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">kab_kot</th>\
                <td class="visible-with-data" id="kab_kot">' + (feature.properties['kab_kot'] !== null ? autolinker.link(String(feature.properties['kab_kot']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">kecamatan</th>\
                <td class="visible-with-data" id="kecamatan">' + (feature.properties['kecamatan'] !== null ? autolinker.link(String(feature.properties['kecamatan']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <th scope="row">desa_kel</th>\
                <td class="visible-with-data" id="desa_kel">' + (feature.properties['desa_kel'] !== null ? autolinker.link(String(feature.properties['desa_kel']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['ttk_ruas_a'] !== null ? autolinker.link(String(feature.properties['ttk_ruas_a']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['ttk_ruas_1'] !== null ? autolinker.link(String(feature.properties['ttk_ruas_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kd_patok'] !== null ? autolinker.link(String(feature.properties['kd_patok']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['km_awal'] !== null ? autolinker.link(String(feature.properties['km_awal']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['km_akhir'] !== null ? autolinker.link(String(feature.properties['km_akhir']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['nm_lintas'] !== null ? autolinker.link(String(feature.properties['nm_lintas']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_baik'] !== null ? autolinker.link(String(feature.properties['kon_baik']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_sdg'] !== null ? autolinker.link(String(feature.properties['kon_sdg']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_rgn'] !== null ? autolinker.link(String(feature.properties['kon_rgn']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_rusak'] !== null ? autolinker.link(String(feature.properties['kon_rusak']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_mntp'] !== null ? autolinker.link(String(feature.properties['kon_mntp']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['kon_t_mntp'] !== null ? autolinker.link(String(feature.properties['kon_t_mntp']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['panjang'] !== null ? autolinker.link(String(feature.properties['panjang']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['lbr_keras'] !== null ? autolinker.link(String(feature.properties['lbr_keras']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['lhrt'] !== null ? autolinker.link(String(feature.properties['lhrt']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['vcr'] !== null ? autolinker.link(String(feature.properties['vcr']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['tipe_jln'] !== null ? autolinker.link(String(feature.properties['tipe_jln']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['mst'] !== null ? autolinker.link(String(feature.properties['mst']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['tanah_kri'] !== null ? autolinker.link(String(feature.properties['tanah_kri']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['macadam'] !== null ? autolinker.link(String(feature.properties['macadam']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['aspal'] !== null ? autolinker.link(String(feature.properties['aspal']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['rigid'] !== null ? autolinker.link(String(feature.properties['rigid']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['thn_pen_ak'] !== null ? autolinker.link(String(feature.properties['thn_pen_ak']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['jns_pen'] !== null ? autolinker.link(String(feature.properties['jns_pen']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['koord_x_aw'] !== null ? autolinker.link(String(feature.properties['koord_x_aw']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['koord_y_aw'] !== null ? autolinker.link(String(feature.properties['koord_y_aw']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['koord_x_ak'] !== null ? autolinker.link(String(feature.properties['koord_x_ak']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['koord_y_ak'] !== null ? autolinker.link(String(feature.properties['koord_y_ak']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
            <tr>\
                <td colspan="2">' + (feature.properties['shape_le_1'] !== null ? autolinker.link(String(feature.properties['shape_le_1']).replace(/'/g, '\'').toLocaleString()) : '') + '</td>\
            </tr>\
        </table>';
    var content = removeEmptyRowsFromPopupContent(popupContent, feature);
    layer.on('popupopen', function(e) {
        addClassToPopupIfMedia(content, e.popup);
    });
    layer.bindPopup(content, { maxHeight: 400 });
}

function style_JaringanJalan_4_0(feature) {
    switch(String(feature.properties['kecamatan'])) {
        default:
            return {
        pane: 'pane_JaringanJalan_4',
        opacity: 1,
        color: 'rgba(127,39,4,0.7529411764705882)',
        dashArray: '',
        lineCap: 'square',
        lineJoin: 'bevel',
        weight: 1.0,
        fillOpacity: 0,
        interactive: true,
    }
            break;
    }
}
map.createPane('pane_JaringanJalan_4');
map.getPane('pane_JaringanJalan_4').style.zIndex = 404;
map.getPane('pane_JaringanJalan_4').style['mix-blend-mode'] = 'normal';
var layer_JaringanJalan_4 = new L.geoJson(json_JaringanJalan_4, {
    attribution: '',
    interactive: true,
    dataVar: 'json_JaringanJalan_4',
    layerName: 'layer_JaringanJalan_4',
    pane: 'pane_JaringanJalan_4',
    onEachFeature: pop_JaringanJalan_4,
    style: style_JaringanJalan_4_0,
});
bounds_group.addLayer(layer_JaringanJalan_4);
map.addLayer(layer_JaringanJalan_4);
const url = {"Nominatim OSM": "https://nominatim.openstreetmap.org/search?format=geojson&addressdetails=1&",
"France BAN": "https://api-adresse.data.gouv.fr/search/?"}
var photonControl = L.control.photon({
    url: url["Nominatim OSM"],
    feedbackLabel: '',
    position: 'topleft',
    includePosition: true,
    initial: true,
    // resultsHandler: myHandler,
}).addTo(map);
photonControl._container.childNodes[0].style.borderRadius="10px"
// Create a variable to store the geoJSON data
var x = null;
// Create a variable to store the marker
var marker = null;
// Add an event listener to the Photon control to create a marker from the returned geoJSON data
var z = null;
photonControl.on('selected', function(e) {
    console.log(photonControl.search.resultsContainer);
    if (x != null) {
        map.removeLayer(obj3.marker);
        map.removeLayer(x);
    }
    obj2.gcd = e.choice;
    x = L.geoJSON(obj2.gcd).addTo(map);
    var label = typeof obj2.gcd.properties.label === 'undefined' ? obj2.gcd.properties.display_name : obj2.gcd.properties.label;
    obj3.marker = L.marker(x.getLayers()[0].getLatLng()).bindPopup(label).addTo(map);
    map.setView(x.getLayers()[0].getLatLng(), 17);
    z = typeof e.choice.properties.label === 'undefined'? e.choice.properties.display_name : e.choice.properties.label;
    console.log(e);
    e.target.input.value = z;
});
var search = document.getElementsByClassName("leaflet-photon leaflet-control")[0];
search.classList.add("leaflet-control-search")
search.style.display = "flex";
search.style.backgroundColor="rgba(255,255,255,0.5)" 

// Create the new button element
var button = document.createElement("div");
button.id = "gcd-button-control";
button.className = "gcd-gl-btn fa fa-search search-button";

// Insert the button at the beginning of the search control
search.insertBefore(button, search.firstChild);
last = search.lastChild;
last.style.display = "none";
button.addEventListener("click", function (e) {
    if (last.style.display === "none") {
        last.style.display = "block";
    } else {
        last.style.display = "none";
    }
});
setBounds();
var i = 0;
layer_ProvinsiJawaBarat_1.eachLayer(function(layer) {
    var context = {
        feature: layer.feature,
        variables: {}
    };
    layer.bindTooltip((layer.feature.properties['NAME_2'] !== null?String('<div style="color: #323232; font-size: 9pt; font-family: \'Perpetua Titling MT\', sans-serif;">' + layer.feature.properties['NAME_2']) + '</div>':''), {permanent: true, offset: [-0, -16], className: 'css_ProvinsiJawaBarat_1'});
    labels.push(layer);
    totalMarkers += 1;
        layer.added = true;
        addLabel(layer, i);
        i++;
});
resetLabels([layer_ProvinsiJawaBarat_1,layer_Titik_bank_sampah_3]);
map.on("zoomend", function(){
    resetLabels([layer_ProvinsiJawaBarat_1,layer_Titik_bank_sampah_3]);
});
map.on("layeradd", function(){
    resetLabels([layer_ProvinsiJawaBarat_1,layer_Titik_bank_sampah_3]);
});
map.on("layerremove", function(){
    resetLabels([layer_ProvinsiJawaBarat_1,layer_Titik_bank_sampah_3]);
});
function onEachFeature(feature, layer) {
    if (feature.properties) {
        let props = feature.properties;

        // Hilangkan field yang tidak ingin ditampilkan
        delete props.path;
        delete props.file;
        delete props.shape;
        delete props.source;

        // Tampilkan hanya data penting dalam format rapi
        let popupContent = `
        <div class="popup-container">
            <h3>${props.Nama || "Nama Tidak Diketahui"}</h3>
            <div class="popup-item"><b>Alamat:</b> ${props.Alamat || "-"}</div>
            <div class="popup-item"><b>Kecamatan:</b> ${props.Kecamatan || "-"}</div>
            <div class="popup-item"><b>Kabupaten/Kota:</b> ${props.Kabupaten || "-"}</div>
            <div class="popup-item"><b>Provinsi:</b> ${props.Provinsi || "-"}</div>
            <div class="popup-coord">
                <span>Koordinat: ${feature.geometry.coordinates[1].toFixed(5)}, ${feature.geometry.coordinates[0].toFixed(5)}</span>
            </div>
        </div>
        `;
        layer.bindPopup(popupContent, { className: 'custom-popup' });
    }
}
function pop_Titik_bank_sampah(feature, layer) {
    var props = feature.properties;

      var popupContent = `
        <div class="bank-sampah-popup">
            <div class="bank-popup-header">
                <h3 class="bank-popup-title">${props.Nama || 'Bank Sampah'}</h3>
                <div class="bank-popup-subtitle">${props.Kecamatan || ''}</div>
            </div>
            
            <div class="bank-popup-body">
                <div class="bank-popup-section">
                    <div class="bank-popup-section-title">📍 Alamat</div>
                    <div class="bank-popup-address">${props.Alamat || 'Alamat tidak tersedia'}</div>
                </div>
                
                <div class="bank-popup-section">
                    <div class="bank-popup-section-title">🌐 Koordinat</div>
                    <div class="bank-popup-coordinates">
                        <div class="coordinate-item">
                            <div class="coordinate-label">Latitude</div>
                            <div class="coordinate-value">${feature.geometry.coordinates[1].toFixed(5)}</div>
                        </div>
                        <div class="coordinate-item">
                            <div class="coordinate-label">Longitude</div>
                            <div class="coordinate-value">${feature.geometry.coordinates[0].toFixed(5)}</div>
                        </div>
                    </div>
                </div>
                
                <div class="bank-popup-divider"></div>
                
                <div class="bank-popup-section">
                    <div class="bank-popup-footer-text">♻️ Bank Sampah</div>
                </div>
            </div>
        </div>
    `;
    
    return popupContent;
}

// Cara penggunaan di marker:
marker.bindPopup(createBankSampahPopup(feature));