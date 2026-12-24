(function() {
  const fn = function() {
    Bokeh.safely(function() {
      (function(root) {
        function embed_document(root) {
        const docs_json = '{"2ecbb45c-4d5a-4352-a7fd-633dcfff2e73":{"version":"3.10.2","title":"Bokeh Application","config":{"type":"object","name":"DocumentConfig","id":"p1226","attributes":{"notifications":{"type":"object","name":"Notifications","id":"p1227"}}},"roots":[{"type":"object","name":"Figure","id":"p1192","attributes":{"width":500,"height":350,"x_range":{"type":"object","name":"FactorRange","id":"p1202","attributes":{"factors":["\\u308a\\u3093\\u3054","\\u307f\\u304b\\u3093","\\u30d0\\u30ca\\u30ca","\\u3076\\u3069\\u3046"]}},"y_range":{"type":"object","name":"DataRange1d","id":"p1194","attributes":{"start":0}},"x_scale":{"type":"object","name":"CategoricalScale","id":"p1203"},"y_scale":{"type":"object","name":"LinearScale","id":"p1204"},"title":{"type":"object","name":"Title","id":"p1195","attributes":{"text":"\\u597d\\u304d\\u306a\\u679c\\u7269"}},"renderers":[{"type":"object","name":"GlyphRenderer","id":"p1223","attributes":{"data_source":{"type":"object","name":"ColumnDataSource","id":"p1217","attributes":{"selected":{"type":"object","name":"Selection","id":"p1218","attributes":{"indices":[],"line_indices":[]}},"selection_policy":{"type":"object","name":"UnionRenderers","id":"p1219"},"data":{"type":"map","entries":[["x",["\\u308a\\u3093\\u3054","\\u307f\\u304b\\u3093","\\u30d0\\u30ca\\u30ca","\\u3076\\u3069\\u3046"]],["top",[5,3,4,2]]]}}},"view":{"type":"object","name":"CDSView","id":"p1224","attributes":{"filter":{"type":"object","name":"AllIndices","id":"p1225"}}},"glyph":{"type":"object","name":"VBar","id":"p1220","attributes":{"x":{"type":"field","field":"x"},"width":{"type":"value","value":0.8},"top":{"type":"field","field":"top"},"line_color":{"type":"value","value":"#1f77b4"},"fill_color":{"type":"value","value":"#1f77b4"}}},"nonselection_glyph":{"type":"object","name":"VBar","id":"p1221","attributes":{"x":{"type":"field","field":"x"},"width":{"type":"value","value":0.8},"top":{"type":"field","field":"top"},"line_color":{"type":"value","value":"#1f77b4"},"line_alpha":{"type":"value","value":0.1},"fill_color":{"type":"value","value":"#1f77b4"},"fill_alpha":{"type":"value","value":0.1},"hatch_alpha":{"type":"value","value":0.1}}},"muted_glyph":{"type":"object","name":"VBar","id":"p1222","attributes":{"x":{"type":"field","field":"x"},"width":{"type":"value","value":0.8},"top":{"type":"field","field":"top"},"line_color":{"type":"value","value":"#1f77b4"},"line_alpha":{"type":"value","value":0.2},"fill_color":{"type":"value","value":"#1f77b4"},"fill_alpha":{"type":"value","value":0.2},"hatch_alpha":{"type":"value","value":0.2}}}}}],"toolbar":{"type":"object","name":"Toolbar","id":"p1201","attributes":{"tools":[{"type":"object","name":"HoverTool","id":"p1215","attributes":{"renderers":"auto","tooltips":"@x: @top \\u4eba","sort_by":null}},{"type":"object","name":"SaveTool","id":"p1216"}]}},"left":[{"type":"object","name":"LinearAxis","id":"p1210","attributes":{"ticker":{"type":"object","name":"BasicTicker","id":"p1211","attributes":{"mantissas":[1,2,5]}},"formatter":{"type":"object","name":"BasicTickFormatter","id":"p1212"},"axis_label":"\\u4eba\\u6570","major_label_policy":{"type":"object","name":"AllLabels","id":"p1213"}}}],"below":[{"type":"object","name":"CategoricalAxis","id":"p1205","attributes":{"ticker":{"type":"object","name":"CategoricalTicker","id":"p1206"},"formatter":{"type":"object","name":"CategoricalTickFormatter","id":"p1207"},"major_label_policy":{"type":"object","name":"AllLabels","id":"p1208"}}}],"center":[{"type":"object","name":"Grid","id":"p1209","attributes":{"axis":{"id":"p1205"},"grid_line_color":null}},{"type":"object","name":"Grid","id":"p1214","attributes":{"dimension":1,"axis":{"id":"p1210"}}}]}}]}}';
        const render_items = [{"docid":"2ecbb45c-4d5a-4352-a7fd-633dcfff2e73","roots":{"p1192":"b2bf60c2-06e4-4a34-b237-74b4f8229e10"},"root_ids":["p1192"]}];
        root.Bokeh.embed.embed_items(docs_json, render_items);
        }
        if (root.Bokeh !== undefined) {
          embed_document(root);
        } else {
          let attempts = 0;
          const timer = setInterval(function(root) {
            if (root.Bokeh !== undefined) {
              clearInterval(timer);
              embed_document(root);
            } else {
              attempts++;
              if (attempts > 100) {
                clearInterval(timer);
                console.log("Bokeh: ERROR: Unable to run BokehJS code because BokehJS library is missing");
              }
            }
          }, 10, root)
        }
      })(window);
    });
  };
  if (document.readyState != "loading") fn();
  else document.addEventListener("DOMContentLoaded", fn);
})();
