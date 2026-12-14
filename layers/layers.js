var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PenggunaanLahanFix_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanFix_1 = format_PenggunaanLahanFix_1.readFeatures(json_PenggunaanLahanFix_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanFix_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanFix_1.addFeatures(features_PenggunaanLahanFix_1);
var lyr_PenggunaanLahanFix_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanFix_1, 
                style: style_PenggunaanLahanFix_1,
                popuplayertitle: 'Penggunaan Lahan Fix',
                interactive: true,
    title: 'Penggunaan Lahan Fix<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_0.png" /> empang<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_1.png" /> hutaan<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_2.png" /> hutan<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_3.png" /> kebun<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_4.png" /> krbun<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_5.png" /> ladang<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_6.png" /> pemukiiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_7.png" /> pemukimaan<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_8.png" /> pemukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_9.png" /> permukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_10.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_11.png" /> sawah<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_12.png" /> sawahh<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_13.png" /> semak belukar<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_14.png" /> sungai<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_15.png" /> tanah  kosong<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_16.png" /> tanah kosong<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_17.png" /> <br />' });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_PenggunaanLahanFix_1.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_PenggunaanLahanFix_1];
lyr_PenggunaanLahanFix_1.set('fieldAliases', {'id': 'id', 'Jenis tutu': 'Jenis tutu', 'Nilai CP': 'Nilai CP', });
lyr_PenggunaanLahanFix_1.set('fieldImages', {'id': 'TextEdit', 'Jenis tutu': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_PenggunaanLahanFix_1.set('fieldLabels', {'id': 'no label', 'Jenis tutu': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_PenggunaanLahanFix_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});