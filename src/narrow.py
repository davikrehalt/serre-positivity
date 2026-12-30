"""Break long displays at mathematical boundaries on narrow screens.
The wide layout and the 'Copy LaTeX' action retain the source TeX.
"""
import re
def lines(*parts):
    return r'\begin{gathered}' +r'\\[.25em]'.join(part.strip() for part in parts)+r'\end{gathered}'
def compact(src):
    t=' '.join(src.split())
    if t.startswith(r'\operatorname{cl}(D\Lot_R E)=\sum_i'):
        a,b,c=t.split('=')
        return r'\begin{aligned}'+a+r'&='+b+r'\\&='+c+r'\end{aligned}'
    if t.startswith(r'\sum_a(-1)^a\ell_R') and r'\ \ge\ \prod_i' in t:
        a,b=t.split(r'\ \ge\ ',1)
        return lines(a,r'{}\ge '+b)
    if t.startswith(r'0\to F^+/(\mathbf z,b)'):
        a,b=t.split(r'\to F^+/(\mathbf z,a)')
        return lines(a, r'\phantom{0\quad}{}\to F^+/(\mathbf z,a)'+b)
    if t.startswith((r'\operatorname{Hom}_{R\text{-alg}}(W_R(B)',r'W_R((\widehat{D^+})^\flat)\Lot_R E',r'Z\Lot_E N\simeq \widehat{D^+}')):
        first,*rest=t.split(r'\simeq')
        return lines(first,*[r'{}\simeq '+part for part in rest])
    if t.startswith(r'W_{J_E}((D^+/p)^\flat)\Lot_{J_E} E\longrightarrow'):
        a,b=t.split(r'\longrightarrow',1)
        return lines(a,r'{}\longrightarrow '+b)
    if t.startswith(r'\mathcal C_E=\mathcal C\otimes_{\Perf(J_E)}'):
        a,b=t.split(r'\simeq',1)
        return lines(a,r'{}\simeq '+b)
    if t.startswith(r'W_R\big((\widehat{D^+})^\flat\big)=A_{\inf}'):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith(r'R\longleftarrow W(k)[[\mathbf z]]\longrightarrow A_'):
        a,b=t.split(r'\longrightarrow',1)
        return lines(a,r'{}\longrightarrow '+b)
    if t.startswith(r'\begin{aligned} K_{A_{\inf}(D^+)\otimes_{W(k)}E_b}'):
        start,tail=t.removeprefix(r'\begin{aligned} ').removesuffix(r'\end{aligned}').split('&',1)
        return lines(start,*[r'{}'+s.strip().replace('&','') for s in tail.split(r'\\')])
    if t.startswith(r'p-f([z_1^\flat]'):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith((r'\begin{aligned} \chi_\nu\big((Z\Lot_E N)', r'\begin{aligned} \nu(M\otimes_k(E^+/\m_{J_E}')):
        rows=t.removeprefix(r'\begin{aligned} ').removesuffix(r'\end{aligned}').split(r'\\')
        parts=[]
        for row in rows:
            lhs,rhs=row.split('&=',1)
            if lhs.strip():parts.append(lhs.strip())
            parts.append(r'{}='+rhs.strip())
        return lines(*parts)
    if t.startswith(r'[E:J_E]\,\chi_\nu(Z\Lot_E E^+)'):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith(r'K_0\operatorname{Coh}_{\rm tors}(F)'):
        left,right=t.split(r'\longrightarrow K_0\Perf(K)',1)
        return lines(left,r'{}\longrightarrow K_0\Perf(K)'+right)
    if t.startswith((r'\operatorname{Hom}_F(M,N)\otimes_F K',r'\Perf_I(H)\otimes_',r'K(\Perf_{\mathfrak a}(H))_{\Q}')):
        left,right=t.split(r'\simeq',1)
        return lines(left,r'{}\simeq '+right)
    if t.startswith((r'\operatorname{Coh}(F)\longrightarrow\Perf(K)',r'Z=D^+\Lot_R E\in\mathcal C_E,')):
        return lines(*t.split(r'\qquad',1))
    if t.startswith(r'K_0(\mathcal C)_{\Q}\longrightarrow') and r'\quad\text{is surjective}' in t:
        return lines(*t.split(r'\quad',1))
    if t.startswith((r'\operatorname{Coh}(F)\longrightarrow\mathcal C',r'\frac{[T]}{[T:F]}-[F]')):
        return lines(*re.split(r'\\q(?:quad|uad)',t,maxsplit=1))
    if t.startswith(r'K_0(\Perf_I(H\Lot_J F^+))'):
        group,arrow=t.split(r'\longrightarrow',1)
        target,obj=arrow.split(r'\qquad',1)
        return lines(group,r'{}\longrightarrow '+target,obj)
    if t.startswith(r'[F:J]\cdot\frac{1}{|G|}\sum_'):
        a,b=t.split('-',1)
        return lines(a,r'{}-'+b)
    if t.startswith((r'\chi_\nu\big((Z\Lot_E N)\Lot_{J_E}',r'[W\Lot_J F^+]=\chi_')):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith(r'[W]\longmapsto\chi_\nu(W\Lot_T E^+)'):
        return lines(*t.split(r'\quad',1))
    if t.startswith(r'\begin{aligned} [E:J_E]\,\chi_\nu(Z\Lot_E E^+)'):
        a,b=t.removeprefix(r'\begin{aligned} ').removesuffix(r'\end{aligned}').replace('&','').split(r'\\')
        lhs,rhs=a.split('=',1)
        return lines(lhs,r'{}='+rhs,r'{}'+b.strip())
    if t.startswith((r'[D:J]\,',r'[F:J]\,',r'[S:J]\,',r'[V]\longmapsto [V]_B\boxtimes')):
        if r'\longmapsto' in t:
            a,b=t.split(r'\longmapsto',1)
            return lines(a,r'{}\longmapsto '+b)
        if '=' in t:
            a,b=t.split('=',1)
            return lines(a,r'{}='+b)
    if t.startswith(r'\begin{gathered} \big(\operatorname{Mod}(D^+/\m_{J_D}D^+)^\heartsuit\big)^\simeq \times'):
        source,target=t.removeprefix(r'\begin{gathered} ').removesuffix(r'\end{gathered}').split(r'\\')
        left,right=source.split(r'\times',1)
        right,arrow=right.split(r'\longrightarrow',1)
        return lines(left,r'{}\times '+right,r'{}\longrightarrow '+arrow,target)
    if t.startswith(r'(D^+/\m_{J_D}D^+)\otimes_k') and r'\twoheadrightarrow' in t:
        source,target=t.split(r'\twoheadrightarrow',1)
        return lines(source,r'{}\twoheadrightarrow '+target)
    if t.startswith(r'\begin{gathered} (D^+/\m_{J_D}D^+)\otimes_k') and r'\twoheadrightarrow' in t:
        source,target=t.removeprefix(r'\begin{gathered} ').removesuffix(r'\end{gathered}').split(r'\\')
        fiber,iso=target.split(r'\simeq',1)
        return lines(source,fiber,r'{}\simeq '+iso)
    if t.startswith(r'\nu\colon\big(\operatorname{Mod}((D^+/\m_{J_D}D^+)'):
        source,target=t.split(r'\longrightarrow',1)
        left,right=source.split(r'\otimes_k',1)
        return lines(left,r'{}\otimes_k '+right,r'{}\longrightarrow '+target)
    if t.startswith((r'\lambda_F\colon \big(\operatorname{Mod}',r'\Lambda_{D,E}\colon\big(\operatorname{Mod}')):
        source,target=t.split(r'\longrightarrow',1)
        return lines(source,r'{}\longrightarrow '+target)
    if t.startswith(r'S_H=\bigotimes_i') and r'\qquad' in t:
        return lines(*t.split(r'\qquad',1))
    if t.startswith(r'\Lambda_{D,E}(M)=[D:J_D]'):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith(r'\operatorname{Mod}_') and r'\simeq' in t:
        a,b=t.split(r'\simeq',1)
        return lines(a,r'{}\simeq '+b)
    if t.startswith(r'\lambda_F(U)=[F:J_F]'):
        a,b=t.split(r'\qquad',1)
        return lines(a,b)
    if t.startswith((r'\Lambda_{D,E}((D^+\otimes_R E^+)\otimes_R k)',r'\Lambda_{D,E}(L_D\otimes_k L_E)=\lambda_D',r'\eta(C_\Gamma/uC_\Gamma)=',r'd((B/uB)\otimes_k X)=')):
        a,b=t.split('=',1)
        return lines(a,r'{}='+b)
    if t.startswith(r'(D^+\otimes_R E^+)\otimes_R k') and r'\simeq' in t:
        a,b=t.split(r'\simeq',1)
        return lines(a,r'{}\simeq '+b)
    if t.startswith(r'\operatorname{Hom}_{\mathcal A}(V\otimes_O X,Y)'):
        a,b=t.split(r'\simeq',1)
        return lines(a,r'{}\simeq '+b)
    if t.startswith(r'S\otimes_O X\twoheadrightarrow S\otimes_{S_i}'):
        a,b=t.split(r'\twoheadrightarrow',1)
        return lines(a,r'{}\twoheadrightarrow '+b)
    if t.startswith(r'\begin{aligned} d(Y/U)&='):
        a,b=t.removeprefix(r'\begin{aligned} ').removesuffix(r'\end{aligned}').replace('&','').split(r'\\')
        return lines('d(Y/U)',r'{}'+a.split('d(Y/U)',1)[1],r'{}'+b.strip())
    if t.startswith(r'\eta((C_\Gamma/uC_\Gamma)\otimes_k X)'):
        a,b=t.split(r'\le',1)
        return lines(a,r'{}\le '+b)
    if t.startswith(r'K_0\big(\operatorname{Mod}^{\mathrm{fg}}(A)'):
        a,b=t.split(r'\xrightarrow{\sim}',1)
        return lines(a,r'{}\xrightarrow{\sim}'+b)
    if t.startswith(r'\mathcal K(C)\xrightarrow{\sim}') and r'\operatorname{Mod}_H' in t:
        a,b=t.split(r'\xrightarrow{\sim}',1)
        return lines(a,r'{}\xrightarrow{\sim}'+b)
    if t.startswith((r'0<\lambda(D^+\otimes_R E^+)=',r'[D^+\Lot_R E^+]=',r'[D^+\otimes_R E^+]=')) and r'L_D\otimes_k L_E' in t:
        left,right=t.split('=',1)
        return lines(left,r'{}='+right)
    if t.startswith((r'[T:J]\,[Z\Lot_T F^+]', r'\lambda((D^+\otimes_R E^+)\otimes_R k)', r'P_{D,E}(1)=\sum_')):
        parts=t.split('=')
        return lines(parts[0],*['{}='+part for part in parts[1:]])
    if t.startswith(r'\begin{aligned} \norm{f\boxtimes g-') and r'&\le' in t:
        lhs,rhs=t.removeprefix(r'\begin{aligned}').removesuffix(r'\end{aligned}').split(r'&\le',1)
        return lines(lhs,r'{}\le '+rhs)
    if t.startswith(r"(X'\otimes_O Y)^{\oplus r}\longrightarrow"):
        lhs,rhs=t.split(r'\longrightarrow',1)
        return lines(lhs,r'{}\longrightarrow '+rhs)
    if t.startswith(r'\pi_0\big((H\Lot_J') and r'\simeq' in t:
        lhs,rhs=t.split(r'\simeq',1)
        return lines(lhs,r'{}\simeq '+rhs)
    if t.startswith(r'\begin{aligned}') and r"\operatorname{coker}" in t:
        return lines(r"(X'\oplus H)\otimes_C(Y\oplus Y')",r"{}\simeq (X'\otimes_O Y)",r"{}\oplus\operatorname{coker}\Big(\sum_{i=1}^r f_i\otimes_O g_i\Big).")
    if t.startswith(r'\sum_{\sigma\in U}\sigma(a)') and r'\prod_{\tau\in U-' in t and r'(X-\tau y)' in t:
        i=t.rindex(r'\prod_{\tau\in U-')
        return lines(t[:i],r'{}\cdot '+t[i:])
    if t.startswith(r'\lambda(D^+\otimes_S V\otimes_T E^+)'):
        a,b=t.split('=',1)
        return lines(a,'{}='+b)
    if t.startswith(r'K(\mathbf x,\mathbf y;M\Lot_R N)'):
        a,b=t.split(r'\simeq',1)
        return lines(a,r'{}\simeq '+b)
    if t.startswith('H-jP='):
        return lines(r"H-jP=1\otimes 1-S_U\otimes S_V",r"{}-(j_UF)\otimes(j_VG)")
    if r'\qquad' in t:
        s=t.split(r'\qquad')
        # Two small clauses may continue to share a line.
        if len(s)==4 and (t.startswith('K=') or t.startswith('S=') or t.startswith('U=')):
            return lines(*[r'\quad '.join(s[i:i+2]) for i in (0,2)])
        if len(s)==4 and t.startswith('L='):
            return lines(r'\quad '.join(s[:2]),s[2],s[3])
        if len(s)==3 and (t.startswith('J=W') or t.startswith(r'\pair')):
            return lines(r'\quad '.join(s[:2]),s[2])
        if len(s)==3 and (t.startswith('P_0=') or t.startswith('J_j=')):
            return lines(s[0],r'\quad '.join(s[1:]))
        return lines(*s)
    if r'\quad' in t and r'\begin' not in t:
        parts=t.split(r'\quad')
        if len(parts)==4:return lines(*[r'\quad '.join(parts[i:i+2]) for i in (0,2)])
        return lines(*parts)
    if t.startswith(r'\begin{aligned} \chi_R'):
        a,b=t.removeprefix(r'\begin{aligned} ').removesuffix(r'\end{aligned}').replace('&','').split(r'\\')
        return lines(a,b)
    if t.startswith(r'J_F=\begin{cases}'):
        return lines(r'\text{Mixed characteristic:}',r'J_F=O[[x_2,\ldots,x_s]],\quad x_1=p,',r'\text{Characteristic }p\text{:}',r'J_F=k[[x_1,\ldots,x_s]].')
    if t.startswith(r'u(V)=\inf\left'):
        return lines(r'u(V)=\inf\left\{\sum_i w_F(S_i,Q_i)\right.',r'\left.\vphantom{\sum_i}\ \middle|\ \begin{gathered}0=V_0\subseteq V_1\subseteq\cdots\subseteq V_l=V,\\ A/Q_i A\twoheadrightarrow V_i/V_{i-1}\end{gathered}\right\}.')
    if t.startswith(r'B_{S,b}=\im'):
        return lines(r'B_{S,b}=\im\!\big(',r'\operatorname{Map}_\Gamma(I_S,A/p^{b+1}A)',r'\longrightarrow\operatorname{Map}_\Gamma(I_S,A/p^b A)\big).')
    if t.startswith(r'\sum_{\sigma\in I} x('):
        # Keep the whole summand in the scope of the summation sign.
        return (r'\sum_{\sigma\in I}\left(\begin{gathered}x(\sigma)\frac{\Delta}{\prod_{\tau\in I-\{\sigma\}}(y(\sigma)-y(\tau))}'
                r'\\[-.2em]{}\cdot\prod_{\tau\in I-\{\sigma\}}(X-y(\tau))\end{gathered}\right).')
    if t.startswith((r'\Lambda_F\big(\HH_i',r'\Lambda_F(\Tor_i')):
        return lines(*t.split('=',1)[:1],'{}='+t.split('=',1)[1])
    if not r'\begin' in t and len(t)>45:
        if t.startswith(r'u(A/I)\le'):
            i=t.index('=');return lines(t[:i],'{}'+t[i:])
        for sym in (r'\twoheadrightarrow',r'\longrightarrow',r'\le ',r'\ge ',r'\simeq ',r' \le(',r' \le\ell'):
            if sym in t and t.startswith(('|',r'K_0',r'\HH_',r'\Lambda_',r'r\ell',r'(A_F',r'\big|',r'A_j',r'A_F')):
                i=t.index(sym);return lines(t[:i],'{}'+t[i:])
        if t.startswith(('[S:F]',r'\lambda(W/U)',r'\nu(X\otimes',r'\nu(M\otimes',r'\lambda_P',r'\chi_',r'\Lambda_{D,E}(',r'\Lambda(F^+',r'e_S(z_1',r'\lambda_{P_0}(B_')):
            parts=t.split('=')
            if len(parts)>1:return lines(parts[0],*['{}='+p for p in parts[1:]])
    return None
