import os,json,urllib.request as u,torch,sys
from safetensors.torch import load_file
name=sys.argv[1];W=os.path.expanduser('~/.cache/whisper');os.makedirs(W,exist_ok=True);out=f'{W}/{name}.pt'
B=f'https://huggingface.co/openai/whisper-{name}/resolve/main/'
c=json.load(u.urlopen(B+'config.json'));t=f'{W}/{name}.st'
assert os.system(f"curl -sSfL -o {t} {B}model.safetensors")==0
R=[('model.',''),('encoder.layers.','encoder.blocks.'),('decoder.layers.','decoder.blocks.'),('fc1','mlp.0'),('fc2','mlp.2'),('final_layer_norm','mlp_ln')]
for a,b in (('self_attn','attn'),('encoder_attn','cross_attn')):
    R+=[(f'.{a}.{x}_proj',f'.{b}.{y}') for x,y in (('q','query'),('k','key'),('v','value'),('out','out'))]+[(f'.{a}_layer_norm',f'.{b}_ln')]
R+=[('decoder.embed_tokens','decoder.token_embedding'),('embed_positions.weight','positional_embedding'),('encoder.layer_norm','encoder.ln_post'),('decoder.layer_norm','decoder.ln')]
n={}
for k,v in load_file(t).items():
    if k=='proj_out.weight':continue
    for a,b in R:k=k.replace(a,b)
    n[k]=v
d=dict(n_mels=c['num_mel_bins'],n_vocab=c['vocab_size'],n_audio_ctx=c['max_source_positions'],n_audio_state=c['d_model'],n_audio_head=c['encoder_attention_heads'],n_audio_layer=c['encoder_layers'],n_text_ctx=c['max_target_positions'],n_text_state=c['d_model'],n_text_head=c['decoder_attention_heads'],n_text_layer=c['decoder_layers'])
torch.save({'dims':d,'model_state_dict':n},out);os.remove(t);print('saved',out)
