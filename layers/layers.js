var wms_layers = [];

var format_PenggunaanLahanFix_0 = new ol.format.GeoJSON();
var features_PenggunaanLahanFix_0 = format_PenggunaanLahanFix_0.readFeatures(json_PenggunaanLahanFix_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanFix_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanFix_0.addFeatures(features_PenggunaanLahanFix_0);
var lyr_PenggunaanLahanFix_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanFix_0, 
                style: style_PenggunaanLahanFix_0,
                popuplayertitle: 'Penggunaan Lahan Fix',
                interactive: true,
    title: 'Penggunaan Lahan Fix<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_0.png" /> empang<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_1.png" /> hutaan<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_2.png" /> hutan<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_3.png" /> kebun<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_4.png" /> krbun<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_5.png" /> ladang<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_6.png" /> pemukiiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_7.png" /> pemukimaan<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_8.png" /> pemukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_9.png" /> permukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_10.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_11.png" /> sawah<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_12.png" /> sawahh<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_13.png" /> semak belukar<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_14.png" /> sungai<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_15.png" /> tanah  kosong<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_16.png" /> tanah kosong<br />\
    <img src="styles/legend/PenggunaanLahanFix_0_17.png" /> <br />' });

lyr_PenggunaanLahanFix_0.setVisible(true);
var layersList = [lyr_PenggunaanLahanFix_0];
lyr_PenggunaanLahanFix_0.set('fieldAliases', {'id': 'id', 'Jenis tutu': 'Jenis tutu', 'Nilai CP': 'Nilai CP', });
lyr_PenggunaanLahanFix_0.set('fieldImages', {'id': 'TextEdit', 'Jenis tutu': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_PenggunaanLahanFix_0.set('fieldLabels', {'id': 'no label', 'Jenis tutu': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_PenggunaanLahanFix_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});