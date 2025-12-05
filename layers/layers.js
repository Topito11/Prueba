var wms_layers = [];


        var lyr_WazeWorld_0 = new ol.layer.Tile({
            'title': 'Waze (World)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });
var format_Prueba_1 = new ol.format.GeoJSON();
var features_Prueba_1 = format_Prueba_1.readFeatures(json_Prueba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Prueba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Prueba_1.addFeatures(features_Prueba_1);
var lyr_Prueba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Prueba_1, 
                style: style_Prueba_1,
                popuplayertitle: 'Prueba',
                interactive: true,
                title: '<img src="styles/legend/Prueba_1.png" /> Prueba'
            });

lyr_WazeWorld_0.setVisible(true);lyr_Prueba_1.setVisible(true);
var layersList = [lyr_WazeWorld_0,lyr_Prueba_1];
lyr_Prueba_1.set('fieldAliases', {'Video': 'Video', });
lyr_Prueba_1.set('fieldImages', {'Video': 'ExternalResource', });
lyr_Prueba_1.set('fieldLabels', {'Video': 'no label', });
lyr_Prueba_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});