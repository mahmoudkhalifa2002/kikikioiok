var wms_layers = [];

var format_IRQ_adm1_0 = new ol.format.GeoJSON();
var features_IRQ_adm1_0 = format_IRQ_adm1_0.readFeatures(json_IRQ_adm1_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IRQ_adm1_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm1_0.addFeatures(features_IRQ_adm1_0);
var lyr_IRQ_adm1_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm1_0, 
                style: style_IRQ_adm1_0,
                popuplayertitle: 'IRQ_adm1',
                interactive: true,
                title: '<img src="styles/legend/IRQ_adm1_0.png" /> IRQ_adm1'
            });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'العراق',
                interactive: true,
    title: 'العراق<br />\
    <img src="styles/legend/_1_0.png" /> 12 - 25.4<br />\
    <img src="styles/legend/_1_1.png" /> 25.4 - 28.8<br />\
    <img src="styles/legend/_1_2.png" /> 28.8 - 30.6<br />\
    <img src="styles/legend/_1_3.png" /> 30.6 - 35.6<br />\
    <img src="styles/legend/_1_4.png" /> 35.6 - 42<br />' });

lyr_IRQ_adm1_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_IRQ_adm1_0,lyr__1];
lyr_IRQ_adm1_0.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr__1.set('fieldAliases', {'The station': 'The station', 'X': 'X', 'y': 'y', 'rainfull': 'rainfull', 'Humidity': 'Humidity', 'Evaporation': 'Evaporation', 'temprture': 'temprture', 'speed': 'speed', 'dirction': 'dirction', });
lyr_IRQ_adm1_0.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'TYPE_1': '', 'ENGTYPE_1': '', 'NL_NAME_1': '', 'VARNAME_1': '', });
lyr__1.set('fieldImages', {'The station': '', 'X': '', 'y': '', 'rainfull': '', 'Humidity': '', 'Evaporation': '', 'temprture': '', 'speed': '', 'dirction': '', });
lyr_IRQ_adm1_0.set('fieldLabels', {'ID_0': 'hidden field', 'ISO': 'hidden field', 'NAME_0': 'hidden field', 'ID_1': 'hidden field', 'NAME_1': 'hidden field', 'TYPE_1': 'hidden field', 'ENGTYPE_1': 'hidden field', 'NL_NAME_1': 'hidden field', 'VARNAME_1': 'hidden field', });
lyr__1.set('fieldLabels', {'The station': 'inline label - always visible', 'X': 'inline label - always visible', 'y': 'inline label - always visible', 'rainfull': 'inline label - always visible', 'Humidity': 'inline label - always visible', 'Evaporation': 'inline label - always visible', 'temprture': 'inline label - always visible', 'speed': 'inline label - always visible', 'dirction': 'inline label - always visible', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});