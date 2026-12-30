"""Runs SoulX-Singer-SVC. usage: svc.py REPO MODEL job.npz out.npy   (job: pt, gt at 24 kHz, ptf, gtf at 50 Hz, shift)"""
import sys, numpy as np, torch
repo, ck, job, out = sys.argv[1:5]; sys.path.insert(0, repo)
from soulxsinger.utils.file_utils import load_config
from soulxsinger.models.soulxsinger_svc import SoulXSingerSVC
c = load_config(repo + '/soulxsinger/config/soulxsinger.yaml'); m = SoulXSingerSVC(c)
m.load_state_dict(torch.load(ck, weights_only=True, map_location='cpu')['state_dict'], strict=True); m = m.cuda().half(); m.mel.float(); m.eval()
j = np.load(job); T = lambda k: torch.from_numpy(j[k].astype(np.float32))[None].cuda()
torch.manual_seed(0)
with torch.no_grad(): y, _ = m.infer(T('pt'), T('gt'), T('ptf'), T('gtf'), auto_shift=False, pitch_shift=int(j['shift']), n_steps=32, cfg=float(j['cfg']), use_fp16=True)
np.save(out, y.squeeze().float().cpu().numpy())
