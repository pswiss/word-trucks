# Kokoro with its sound lengths opened up: read how long each sound lasts, or set the lengths by hand
import onnx,onnxruntime as o,numpy as np
from onnx import helper,TensorProto
m=onnx.load("../tts/kokoro-v1.0.onnx");D="/encoder/Cast_output_0"
m.graph.output.append(helper.make_tensor_value_info(D,TensorProto.INT64,None))
onnx.save(m,"k_read.onnx")
m=onnx.load("../tts/kokoro-v1.0.onnx")
for n in m.graph.node:
    for i,x in enumerate(n.input):
        if x==D:n.input[i]="lengths"
o.set_default_logger_severity(3)
m.graph.input.append(helper.make_tensor_value_info("lengths",TensorProto.INT64,[1,"n"]))
onnx.save(m,"k_set.onnx");s=o.InferenceSession("k_set.onnx");print([(i.name,i.type,i.shape) for i in s.get_inputs()])
