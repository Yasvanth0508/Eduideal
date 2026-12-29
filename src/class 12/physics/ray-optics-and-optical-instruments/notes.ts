/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Light

- **Light** is a form of **energy** which produces the sensation of sight.
- Light waves are **electromagnetic waves**, whose nature is **transverse**.
- The speed of light in vacuum is $3 \times 10^{8}$ m/s, but it is different in different media.
- The **speed** and **wavelength** of light change when it travels from one medium to another, but its **frequency remains unchanged**.

### 1.2 Some Important Terms to Know

**Luminous objects:** The objects which **emit their own light** are called luminous objects.

- Examples: Sun, other stars, an oil lamp etc.

**Non-luminous objects:** The objects which do not emit their own light but become visible due to the **reflection of light** falling on them are called non-luminous objects.

- Examples: moon, table, chair, tree etc.

### 1.3 Ray of Light

> **Definition:** A straight line drawn in the **direction of propagation of light** is called a **ray of light**.

### 1.4 Beam of Light

> **Definition:** A **bundle of adjacent light rays** is called a **beam of light**.

Types of beams:

- **Parallel beam:** the rays stay at the same distance from each other, like sunlight.
- **Divergent beam:** the rays spread out from one point, like the light of a small lamp.
- **Convergent beam:** the rays come together at one point, like sunlight after a magnifying glass.

### 1.5 Image, Real Image and Virtual Image

**Image:** If light rays coming from a point of an object **meet or appear to meet** at a point after reflection or refraction, then this point is called the image of that point of the object.

**Real image:** The image obtained by the **real meeting** of light rays is called a real image.

- A real image **can be obtained on a screen**.
- A real image of an object made by one mirror or one lens is **inverted**.

**Virtual image:** The image obtained when light rays do not really meet but only **appear to meet** is called a virtual image.

- A virtual image **cannot be obtained on a screen**.
- A virtual image of an object made by one mirror or one lens is **erect**.

### 2.1 Reflection of Light

> **Definition:** The **returning back of light in the same medium** after striking a surface is called **reflection of light**.

### 2.2 Laws of Reflection

There are **two laws of reflection**:

1. The **incident ray**, the **reflected ray** and the **normal** at the point of incidence all lie in the **same plane**.
2. The **angle of incidence** ($i$) is always equal to the **angle of reflection** ($r$).

$$\boxed{\angle i = \angle r}$$

Both angles are measured from the **normal**, not from the surface of the mirror.

> **Note:** On reflection of light, the speed, frequency and wavelength do not change, but the **intensity gets reduced**.

### 2.3 Mirror

> **Definition:** A **smooth and highly polished** reflecting surface is called a **mirror**.

### 2.4 Plane Mirror

> **Definition:** A highly polished **plane surface** is called a **plane mirror**.

**Properties of the image formed by a plane mirror:**

- Size of image = size of object
- Magnification $= 1$
- Distance of image from the mirror = distance of object from the mirror
- The **focal length** as well as the **radius of curvature** of a plane mirror is **infinity**.
- The **power** of a plane mirror is **zero**.
- The image is **virtual, erect and laterally inverted**.
- When the object moves towards or away from the mirror, the image moves with the **same speed in the opposite direction**.

$$\text{speed of image} = -(\text{speed of object})$$

### 2.5 Concept of Inclined Mirrors

When two plane mirrors are held at an angle $\theta$, the number of images of an object placed between them depends on the value of $\dfrac{360^\circ}{\theta}$.

1. When $\dfrac{360^\circ}{\theta}$ is **even**:

$$\boxed{n = \frac{360^\circ}{\theta} - 1}$$

2. When $\dfrac{360^\circ}{\theta}$ is **odd**:

- $n = \dfrac{360^\circ}{\theta}$, if the object is **not on the bisector** of the angle.
- $n = \dfrac{360^\circ}{\theta} - 1$, if the object is **on the bisector** of the angle.

> **Example:** For $\theta = 60^\circ$, $\dfrac{360^\circ}{60^\circ} = 6$ is even, so the number of images is $6 - 1 = 5$.

### 3.1 Spherical Mirrors

> **Definition:** A mirror whose reflecting surface is a **part of a hollow sphere** is called a **spherical mirror**.

These are of two types:

- Concave mirror
- Convex mirror

**Terms used for a spherical mirror:**

- **Pole (P):** the centre of the mirror surface.
- **Centre of curvature (C):** the centre of the sphere of which the mirror is a part.
- **Radius of curvature (R):** the distance PC, the radius of this sphere.
- **Principal axis:** the straight line through P and C.
- **Principal focus (F):** the point where rays parallel to the principal axis meet, or appear to meet, after reflection.
- **Focal length (f):** the distance PF.

### 3.2 Concave Mirror

> **Definition:** A mirror whose reflecting surface is **towards the centre** of the sphere is called a **concave mirror**.

- A concave mirror converges all rays parallel to the principal axis to its **focus**, so it is also known as a **converging mirror**.

### 3.3 Relation between Radius of Curvature (R) and Focal Length (f) for a Concave Mirror

A ray AB parallel to the principal axis strikes the mirror at B and passes through the focus F after reflection. The line CB is the normal at B.

1. By the law of reflection, $\angle ABC = \angle CBF$, that is $\angle i = \angle r$.
2. AB is parallel to the axis, so $\angle BCF = \angle ABC = \angle i$ (alternate interior angles).
3. So in $\Delta BCF$, $\angle BCF = \angle CBF$, and the triangle is **isosceles**.

$$FB = CF \quad \text{— (i)} \quad [\text{sides opposite to equal angles are equal}]$$

4. For a **small aperture**, B is very close to the pole P.

$$FB = FP \quad \text{— (ii)}$$

5. From (i) and (ii):

$$CF = FP \quad \text{— (iii)}$$

6. Now,

$$PC = CF + FP = 2\,FP$$

7. With the sign convention, $PC = -R$ and $FP = -f$.

$$-R = -2f$$

$$\boxed{R = 2f \quad \text{and} \quad f = \frac{R}{2}}$$

### 3.4 Convex Mirror

> **Definition:** A mirror whose reflecting surface is **away from the centre** of the sphere is called a **convex mirror**. Its reflecting surface bulges outwards.

- A convex mirror **diverges** all the parallel rays falling on it. When these rays are produced backwards, they appear to meet at one point behind the mirror, which is called the **focus**.
- It is also known as a **diverging mirror**.

### 3.5 Relation between Radius of Curvature (R) and Focal Length (f) for a Convex Mirror

A ray AB parallel to the principal axis strikes the mirror at B. The reflected ray, produced backwards, passes through the focus F. The normal at B passes through C.

1. By the law of reflection, the angle of incidence $\angle i$ is equal to the angle of reflection $\angle r$.
2. The reflected ray and the normal are produced backwards, so $\angle CBF = \angle r$ (vertically opposite angles).
3. AB is parallel to the axis, so $\angle BCF = \angle i$ (corresponding angles).
4. So in $\Delta BCF$, $\angle BCF = \angle CBF$.

$$FB = FC \quad \text{— (i)} \quad [\text{sides opposite to equal angles are equal}]$$

5. For a **small aperture**, B is very close to P.

$$FB = FP \quad \text{— (ii)}$$

6. From (i) and (ii):

$$FC = FP \quad \text{— (iii)}$$

7. Now,

$$PC = FP + FC = 2\,FP$$

$$\boxed{R = 2f}$$

### 3.6 Sign Convention for Spherical Mirrors

- All distances are measured from the **pole** of the mirror.
- Distances measured **in the direction of the incident light** are taken as **positive**.
- Distances measured **opposite to the direction of the incident light** are taken as **negative**.
- Heights measured **above** the principal axis are **positive**.
- Heights measured **below** the principal axis are **negative**.

| Mirror | Object distance $u$ | Focal length $f$ | Radius $R$ |
|---|---|---|---|
| Concave | negative | negative | negative |
| Convex | negative | positive | positive |

### 3.7 Notes on Spherical Mirrors

> **Note:** A concave mirror can produce both **real and virtual** images of an object, but a convex mirror produces only **virtual** images of an object.

> **Note:** All derivations are done by assuming that the rays are close to the principal axis and make small angles with it. These are called **paraxial rays** and this is the **small angle approximation**.

### 4.1 Mirror Formula for Concave Mirror (Real Image)

The object AB stands on the axis beyond C. Its real image $A'B'$ is formed between C and F.

1. $\Delta ABC$ and $\Delta A'B'C$ are similar triangles.

$$\frac{AB}{A'B'} = \frac{BC}{B'C} \quad \text{— (i)}$$

2. $\Delta ABP$ and $\Delta A'B'P$ are similar triangles.

$$\frac{AB}{A'B'} = \frac{BP}{B'P} \quad \text{— (ii)}$$

3. From (i) and (ii):

$$\frac{BC}{B'C} = \frac{BP}{B'P}$$

4. Measuring all distances from the pole:

$$\frac{PB - PC}{PC - PB'} = \frac{PB}{PB'}$$

5. With the sign convention, $PB = -u$, $PB' = -v$ and $PC = -R$.

$$\frac{-u + R}{-R + v} = \frac{-u}{-v} = \frac{u}{v}$$

6. Cross multiplying:

$$-uv + vR = -uR + uv$$

$$uR + vR = 2uv$$

7. Dividing the whole equation by $uvR$:

$$\frac{1}{v} + \frac{1}{u} = \frac{2}{R}$$

8. As $R = 2f$:

$$\boxed{\frac{1}{f} = \frac{1}{v} + \frac{1}{u}}$$

This is the **mirror formula**.

### 4.2 Object and Image Positions for Concave Mirror

| Object position | Image position | Nature of image |
|---|---|---|
| At infinity | At the principal focus | Real, inverted and extremely diminished |
| Beyond the centre of curvature | Between the centre of curvature and focus | Real, inverted and diminished |
| At the centre of curvature | At the centre of curvature | Real, inverted and of the same size as the object |
| Between focus and centre of curvature | Beyond the centre of curvature | Real, inverted and enlarged |
| At the principal focus | At infinity | Real, inverted and extremely magnified |
| Between the pole and the focus | Behind the mirror | Virtual, erect and magnified |

### 4.3 Mirror Formula for Convex Mirror (Virtual Image)

The object AB stands in front of the mirror. Its virtual image $A'B'$ is formed behind the mirror, between P and F.

1. $\Delta ABC$ and $\Delta A'B'C$ are similar triangles.

$$\frac{AB}{A'B'} = \frac{BC}{B'C} \quad \text{— (i)}$$

2. $\Delta ABP$ and $\Delta A'B'P$ are similar triangles.

$$\frac{AB}{A'B'} = \frac{BP}{B'P} \quad \text{— (ii)}$$

3. From (i) and (ii), measuring all distances from the pole:

$$\frac{BP + PC}{PC - PB'} = \frac{BP}{PB'}$$

4. With the sign convention, $BP = -u$, $PB' = +v$ and $PC = +R$.

$$\frac{-u + R}{R - v} = \frac{-u}{v}$$

5. Cross multiplying:

$$-uv + vR = -uR + uv$$

$$uR + vR = 2uv$$

6. Dividing both sides by $uvR$:

$$\frac{1}{v} + \frac{1}{u} = \frac{2}{R}$$

7. As $R = 2f$:

$$\boxed{\frac{1}{f} = \frac{1}{u} + \frac{1}{v}}$$

The **same mirror formula** holds for concave and convex mirrors.

### 4.4 Object and Image Positions for Convex Mirror

| Object position | Image position | Nature of image |
|---|---|---|
| At infinity | At the principal focus, behind the mirror | Virtual, erect and extremely diminished |
| Between infinity and pole | Between the pole and the focus, behind the mirror | Virtual, erect and diminished |

### 4.5 Magnification

> **Definition:** The ratio of the **size of the image** to the **size of the object** is called **magnification** ($m$).

$$\boxed{m = \frac{h'}{h} = -\frac{v}{u}}$$

- If $m$ is **positive** → the image is **virtual and erect**.
- If $m$ is **negative** → the image is **real and inverted**.
- If $|m| > 1$ → the image is **enlarged**.
- If $|m| < 1$ → the image is **diminished**.

> **Note:** For concave mirrors $m$ can be positive or negative, but for convex mirrors $m$ is always positive.

> **Note:** When an object moves along the principal axis of a spherical mirror, the speed of the image is $-m^{2} \times$ speed of the object. The minus sign shows that the image moves in the opposite direction.

### 4.6 Uses of Mirrors

**Uses of concave mirror:**

- As a reflector in **search lights**
- In the **head lights** of vehicles
- To see a **large image of the face** (shaving mirror, dentist's mirror)
- In **solar cookers**

**Uses of convex mirror:**

- As a reflector in **street lights**
- As a **rear view mirror** in vehicles
- As a **security mirror** in shops

### 5.1 Refraction of Light

> **Definition:** The **change in the direction** of light rays when they travel **obliquely from one transparent medium to another** is called **refraction of light**.

**Cause of refraction:** The **speed of light is different** in different media.

- From a **rarer** to a **denser** medium, the ray bends **towards the normal**, and $\angle i > \angle r$.
- From a **denser** to a **rarer** medium, the ray bends **away from the normal**, and $\angle i < \angle r$.
- A ray that falls along the normal goes straight on without bending.

### 5.2 Laws of Refraction

1. The **incident ray**, the **refracted ray** and the **normal** at the point of incidence all lie in the **same plane**.
2. The **ratio of the sine of the angle of incidence to the sine of the angle of refraction** is constant for a given pair of media and a given colour of light.

$$\boxed{\frac{\sin i}{\sin r} = \text{constant} = {}_1\mu_2}$$

- Here $\hspace{0pt}{}_1\mu_2$ is called the **refractive index of the second medium with respect to the first medium**.
- This law is also called **Snell's law**.

> **Note:** During refraction, the speed and the wavelength of light change, but the **frequency remains the same**.

### 5.3 How to Apply Snell's Law

$$\boxed{\mu_1 \sin i = \mu_2 \sin r}$$

$$\frac{\sin i}{\sin r} = \frac{\mu_2}{\mu_1}$$

$$\frac{\sin i}{\sin r} = {}_1\mu_2$$

Here $\hspace{0pt}{}_1\mu_2$ means the refractive index of medium 2 with respect to medium 1.

### 5.4 Refractive Index

> **Definition:** The ratio of the **speed of light in vacuum** ($c$) to the **speed of light in a medium** ($v$) is called the **refractive index** of the medium.

$$\boxed{\mu = \frac{c}{v}}$$

- Refractive index of water $= \dfrac{4}{3} = 1.33$
- Refractive index of glass $= \dfrac{3}{2} = 1.50$

The refractive index has **no unit**.

### 5.5 Relative Refractive Index

When light passes from medium 1 to medium 2, the refractive index of medium 2 with respect to medium 1 is written as:

$$\hspace{0pt}{}_1\mu_2 = \frac{\mu_2}{\mu_1} = \frac{c/v_2}{c/v_1} = \frac{v_1}{v_2} = \frac{\lambda_1 f}{\lambda_2 f} = \frac{\lambda_1}{\lambda_2}$$

$$\boxed{{}_1\mu_2 = \frac{\text{speed of light in medium 1}}{\text{speed of light in medium 2}}}$$

### 5.6 Notes on Refraction

> **Note (1):** If the refractive index is **greater**, the speed of light is **smaller** and the bending of light is **greater**.

> **Note (2):** A medium with a higher refractive index is said to be **optically denser** than a medium with a lower refractive index. Optical density is not the same as mass density.

> **Note (3):** For the same angle of incidence, light that enters a denser medium with a **smaller angle of refraction** has been **bent more**.

### 6.1 Refraction through Glass Slab

A rectangular glass slab has two parallel faces. A ray of light that falls on it is refracted **twice**:

- At the first face, from air to glass, it bends **towards the normal**.
- At the second face, from glass to air, it bends **away from the normal**.

The ray that leaves the slab is called the **emergent ray**, and the angle it makes with the normal is the **angle of emergence** ($e$).

### 6.2 Proof that ∠i = ∠e

**To prove:** $\angle i = \angle e$

1. Applying Snell's law at the first face:

$$\mu_a \sin i = \mu_g \sin r$$

$$\frac{\sin i}{\sin r} = \frac{\mu_g}{\mu_a} \quad \text{— (i)}$$

2. Applying Snell's law at the second face:

$$\mu_g \sin r = \mu_a \sin e$$

$$\frac{\sin r}{\sin e} = \frac{\mu_a}{\mu_g} \quad \text{— (ii)}$$

3. Multiplying (i) and (ii):

$$\frac{\sin i}{\sin r} \times \frac{\sin r}{\sin e} = \frac{\mu_g}{\mu_a} \times \frac{\mu_a}{\mu_g} = 1$$

$$\sin i = \sin e$$

$$\boxed{\angle i = \angle e}$$

**Hence proved.**

This shows that the ray of light is **displaced parallel to itself**. This sideways displacement is called **lateral shift** or **lateral displacement**.

### 6.3 Expression for Lateral Displacement

The ray enters the slab at A and leaves it at B. From B, the perpendicular $BN'$ is drawn on the path which the ray would have followed without the slab.

- $BN'$ = lateral displacement ($d$)
- $\angle BAN' = \delta = i - r$
- $AA' = t$ = thickness of the glass slab

1. In $\Delta ABN'$:

$$\sin \delta = \frac{BN'}{AB}$$

$$BN' = AB \sin \delta \quad \text{— (i)}$$

2. In $\Delta AA'B$:

$$\cos r = \frac{AA'}{AB} = \frac{t}{AB}$$

$$AB = \frac{t}{\cos r} \quad \text{— (ii)}$$

3. Putting (ii) in (i):

$$\boxed{d = BN' = \frac{t}{\cos r}\,\sin(i - r)}$$

The lateral shift is larger for a **thicker slab**, a **larger angle of incidence** and a **larger refractive index**.

### 6.4 Refraction through Compound Glass Slab

A compound slab is made of two or more parallel layers. Here air ($\mu_a$) is on both sides, and the layers have refractive indices $\mu_b$ and $\mu_c$.

1. Applying Snell's law at A, from air to layer b:

$$\frac{\sin i}{\sin r_1} = {}^{a}\mu_b \quad \text{— (1)}$$

2. Applying Snell's law at B, from layer b to layer c:

$$\frac{\sin r_1}{\sin r_2} = {}^{b}\mu_c \quad \text{— (2)}$$

3. Applying Snell's law at C, from layer c to air. The emergent ray is parallel to the incident ray, so the angle in air is again $i$:

$$\frac{\sin r_2}{\sin i} = {}^{c}\mu_a \quad \text{— (3)}$$

4. Multiplying (1), (2) and (3):

$$\frac{\sin i}{\sin r_1} \times \frac{\sin r_1}{\sin r_2} \times \frac{\sin r_2}{\sin i} = {}^{a}\mu_b \times {}^{b}\mu_c \times {}^{c}\mu_a$$

$$\hspace{0pt}{}^{a}\mu_b \times {}^{b}\mu_c \times {}^{c}\mu_a = 1$$

5. Since $\hspace{0pt}{}^{c}\mu_a = \dfrac{1}{{}^{a}\mu_c}$:

$$\boxed{{}^{a}\mu_b \times {}^{b}\mu_c = {}^{a}\mu_c}$$

### 7.1 Real Depth and Apparent Depth

An object at the bottom of water appears **raised**, because the rays bend **away from the normal** when they come out into air.

- **Real depth** ($x$) = the actual depth OB of the object O below the surface.
- **Apparent depth** ($y$) = the depth IB at which the object appears to be.

The ray OA leaves the water at A, a point very close to B.

- $\angle AOB = i$ (alternate angles)
- $\angle AIB = r$ (corresponding angles)

1. Applying Snell's law at A:

$$\mu_w \sin i = \mu_a \sin r$$

$$\frac{\sin i}{\sin r} = \frac{\mu_a}{\mu_w} \quad \text{— (i)}$$

2. In $\Delta AOB$ and $\Delta AIB$:

$$\sin i = \frac{BA}{OA}, \qquad \sin r = \frac{BA}{IA} \quad \text{— (ii)}$$

3. Putting (ii) in (i):

$$\frac{\mu_a}{\mu_w} = \frac{IA}{OA}$$

4. As the angle $i$ is very small, A is close to B, so $IA \approx IB$ and $OA \approx OB$.

$$\frac{\mu_a}{\mu_w} = \frac{IB}{OB} = \frac{y}{x}$$

5. For air $\mu_a = 1$:

$$\boxed{\mu_w = \frac{x}{y} = \frac{\text{real depth}}{\text{apparent depth}}}$$

### 7.2 Normal Shift

> **Definition:** The height by which an object **appears to be raised** is called the **normal shift** ($d$).

$$d = \text{real depth} - \text{apparent depth} = x - y$$

$$d = x - \frac{x}{\mu_w}$$

$$\boxed{d = x\left[1 - \frac{1}{\mu_w}\right]}$$

### 7.3 Critical Angle

> **Definition:** The **angle of incidence in the denser medium** for which the **angle of refraction in the rarer medium becomes $90^\circ$** is called the **critical angle** ($i_c$).

1. Applying Snell's law at the surface:

$$\mu_w \sin i = \mu_a \sin r$$

2. At the critical angle, $i = i_c$ and $r = 90^\circ$.

$$\mu_w \sin i_c = \mu_a \sin 90^\circ = \mu_a$$

$$\boxed{i_c = \sin^{-1}\left(\frac{\mu_a}{\mu_w}\right)}$$

Here $\mu_a$ is the refractive index of the rarer medium and $\mu_w$ is the refractive index of the denser medium. If the rarer medium is air, $\sin i_c = \dfrac{1}{\mu}$.

| Medium | Refractive index | Critical angle in air |
|---|---|---|
| Water | 1.33 | $48.75^\circ$ |
| Crown glass | 1.52 | $41.14^\circ$ |
| Dense flint glass | 1.62 | $37.31^\circ$ |
| Diamond | 2.42 | $24.41^\circ$ |

### 7.4 Variation of Critical Angle

**With temperature:** The refractive index of a medium decreases when its temperature rises. So the **critical angle increases with temperature**.

**With colour of light:**

- The refractive index is maximum for **violet** and minimum for **red** light, that is $\mu_V > \mu_R$.
- Therefore, the critical angle is **maximum for red** and **minimum for violet** light.

$$\boxed{C_V < C_R}$$

### 7.5 Total Internal Reflection (TIR)

> **Definition:** When a light ray travelling from a **denser medium towards a rarer medium** falls on the interface at an angle **greater than the critical angle**, it is **completely reflected back into the denser medium**. This phenomenon is called **total internal reflection (TIR)**.

**Conditions for TIR:**

1. Light must travel from a **denser** to a **rarer** medium.
2. The angle of incidence in the denser medium must be **greater than the critical angle** ($i > i_c$).

### 7.6 Applications of TIR

**(1) Mirage**

- A mirage is an **optical illusion** seen in deserts and on hot roads on hot summer days.
- The air near the ground is very hot and becomes **optically rarer**. The air above it is cooler and **optically denser**.
- A ray that comes down from a tree passes from denser to rarer layers and bends away from the normal at each layer. When its angle of incidence becomes greater than the critical angle, it undergoes **total internal reflection** and turns upwards.
- When this ray enters the eye, the person sees an **inverted image of the tree**. It looks as if there is water on the ground, but actually there is no water.

**(2) Sparkling of Diamonds**

- Diamonds shine because of TIR. The critical angle of diamond is very small, only $24.4^\circ$.
- The faces of a diamond are cut so that light which enters it suffers **total internal reflection many times** before it comes out, and this makes it sparkle.

**(3) Prisms as Mirrors**

- Instead of mirrors, some devices like **binoculars** and periscopes use **right-angled glass prisms** ($45^\circ$, $90^\circ$, $45^\circ$).
- Light falls on the inside surface at $45^\circ$, which is greater than the critical angle of glass. So it is totally reflected, and the image is very clear and bright.
- Such prisms can bend a ray by $90^\circ$ or by $180^\circ$, or invert an image **without changing its size**.

**(4) Optical Fibres**

- An optical fibre has a **core**, a **cladding** around the core, and a **plastic jacket** outside.
- The refractive index of the core is **greater** than that of the cladding.
- Repeated TIR at the **core-cladding boundary** keeps the light inside the core, so it can travel long distances with very little loss.

**Uses of optical fibres:**

- In telephone and internet cables
- In the transmission and reception of signals
- In the medical examination of inaccessible parts of the human body, for example in **endoscopy**

### 8.1 Refraction through Spherical Surfaces

A spherical surface separates medium 1 ($\mu_1$) and medium 2 ($\mu_2$). O is the object on the axis, M is the pole, C is the centre of curvature, I is the image, and N is the point where the ray meets the surface. The rays make small angles with the axis.

1. For small angles:

$$\angle NOM = \frac{MN}{OM}, \qquad \angle NCM = \frac{MN}{MC}, \qquad \angle NIM = \frac{MN}{MI}$$

2. In $\Delta NOC$, $i$ is the exterior angle.

$$i = \angle NOM + \angle NCM = \frac{MN}{OM} + \frac{MN}{MC} \quad \text{— (1)}$$

3. Similarly, in $\Delta NIC$:

$$r = \angle NCM - \angle NIM = \frac{MN}{MC} - \frac{MN}{MI} \quad \text{— (2)}$$

4. By Snell's law, $\mu_1 \sin i = \mu_2 \sin r$. For small angles:

$$\mu_1 i = \mu_2 r$$

5. Substituting $i$ and $r$ from (1) and (2):

$$\frac{\mu_1}{OM} + \frac{\mu_2}{MI} = \frac{\mu_2 - \mu_1}{MC}$$

6. With the sign convention, $OM = -u$, $MI = +v$ and $MC = +R$.

$$\boxed{\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}}$$

**Example**

**Question:** Light from a point source in air falls on a spherical glass surface ($\mu = 1.5$ and radius of curvature = 20 cm). The distance of the light source from the glass surface is 100 cm. At what position is the image formed?

**Solution:** Here $u = -100$ cm, $R = +20$ cm, $\mu_1 = 1$ and $\mu_2 = 1.5$.

$$\frac{1.5}{v} + \frac{1}{100} = \frac{0.5}{20}$$

$$\frac{1.5}{v} = \frac{5}{200} - \frac{2}{200} = \frac{3}{200}$$

$$v = \frac{1.5 \times 200}{3} = +100 \text{ cm}$$

The image is formed at a distance of **100 cm** from the glass surface, in the direction of the incident light.

### 8.2 Thin Lenses

> **Definition:** A **thin lens** is a transparent medium, usually glass, bounded by **two surfaces of which at least one is spherical**. Its thickness is very small.

We mainly study two types of lenses:

1. Convex or **converging** lens
2. Concave or **diverging** lens

**Convex lens:** A lens which is **thicker at the centre** and thinner at its ends.

- Types: double convex, plano-convex and concavo-convex lens

**Concave lens:** A lens which is **thinner at the centre** and thicker at its ends.

- Types: double concave, plano-concave and convexo-concave lens

### 8.3 Lens Maker's Formula

A lens of refractive index $\mu_2$ is placed in a medium of refractive index $\mu_1$. Its surfaces have the radii $R_1$ and $R_2$.

**For the first surface**, the image $I_1$ is formed at the distance $v_1$:

$$\frac{\mu_2}{v_1} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R_1} \quad \text{— (1)}$$

**For the second surface**, $I_1$ acts as the object and the final image is formed at $v$:

$$\frac{\mu_1}{v} - \frac{\mu_2}{v_1} = \frac{\mu_1 - \mu_2}{R_2} \quad \text{— (2)}$$

**Adding equations (1) and (2):**

$$\frac{\mu_1}{v} - \frac{\mu_1}{u} = (\mu_2 - \mu_1)\left[\frac{1}{R_1} - \frac{1}{R_2}\right]$$

$$\frac{1}{v} - \frac{1}{u} = \frac{\mu_2 - \mu_1}{\mu_1}\left[\frac{1}{R_1} - \frac{1}{R_2}\right]$$

**When $u = \infty$, $v = f$:**

$$\frac{1}{f} = \left(\frac{\mu_2}{\mu_1} - 1\right)\left[\frac{1}{R_1} - \frac{1}{R_2}\right]$$

Writing $\mu = \dfrac{\mu_2}{\mu_1}$ for the refractive index of the lens with respect to the medium:

$$\boxed{\frac{1}{f} = (\mu - 1)\left[\frac{1}{R_1} - \frac{1}{R_2}\right]}$$

This is the **lens maker's formula**. For a double convex lens $R_1$ is positive and $R_2$ is negative.

### 8.4 Lens Formula

The object AB stands in front of a convex lens with optical centre O. Its real image $A'B'$ is formed on the other side. The ray from A parallel to the axis meets the lens at C.

1. $\Delta A'B'O$ and $\Delta ABO$ are similar.

$$\frac{A'B'}{AB} = \frac{OB'}{OB} \quad \text{— (1)}$$

2. $\Delta A'B'F$ and $\Delta COF$ are similar, and $OC = AB$.

$$\frac{A'B'}{AB} = \frac{FB'}{OF} \quad \text{— (2)}$$

3. From (1) and (2):

$$\frac{OB'}{OB} = \frac{FB'}{OF} = \frac{OB' - OF}{OF}$$

4. With the sign convention, $OB = -u$, $OB' = v$ and $OF = f$.

$$\frac{v}{-u} = \frac{v - f}{f}$$

$$vf = -uv + uf$$

$$uv = uf - vf$$

5. Dividing both sides by $uvf$:

$$\boxed{\frac{1}{f} = \frac{1}{v} - \frac{1}{u}}$$

This **lens formula** holds for convex and concave lenses.

### 8.5 Magnification of Lens

> **Definition:** The ratio of the **size of the image** to the **size of the object** is called the **magnification** of the lens.

$$\boxed{m = \frac{h'}{h} = \frac{v}{u}}$$

- $m$ **positive** → virtual and erect image
- $m$ **negative** → real and inverted image
- $|m| > 1$ → enlarged image
- $|m| < 1$ → diminished image

### 8.6 Power of Lens

> **Definition:** The **ability of a lens to converge or diverge** a beam of light is called the **power** of the lens.

$$\boxed{P = \frac{1}{f\ (\text{in metre})}}$$

- The SI unit of power is **dioptre (D)**.

> **Note:** For a **convex** lens the power is **positive**, as $f$ is positive.

> **Note:** For a **concave** lens the power is **negative**, as $f$ is negative.

### 8.7 Combination of Lenses

Two thin lenses of focal lengths $f_1$ and $f_2$ are placed **in contact**.

**Refraction by lens 1**, which forms the image $I_1$ at the distance $v_1$:

$$\frac{1}{v_1} - \frac{1}{u} = \frac{1}{f_1} \quad \text{— (1)}$$

**Refraction by lens 2**, for which $I_1$ is the object:

$$\frac{1}{v} - \frac{1}{v_1} = \frac{1}{f_2} \quad \text{— (2)}$$

**Adding (1) and (2):**

$$\frac{1}{v} - \frac{1}{u} = \frac{1}{f_1} + \frac{1}{f_2}$$

$$\boxed{\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}}$$

$$\boxed{P = P_1 + P_2}$$

**Cases** (here $P_1$ and $P_2$ are the sizes of the powers, without sign):

- Two convex lenses: $P = P_1 + P_2$
- Convex lens and concave lens: $P = P_1 + (-P_2) = P_1 - P_2$
- Two concave lenses: $P = (-P_1) + (-P_2) = -(P_1 + P_2)$

### 9.1 Dispersion of Light

> **Definition:** The phenomenon of **splitting of white light into its colours** on passing through a prism is called **dispersion of light**.

The seven colours are violet, indigo, blue, green, yellow, orange and red (**VIBGYOR**). The band of colours is called the **spectrum**.

- **Red** has the largest wavelength and the smallest refractive index. It is deviated **least**.
- **Violet** has the smallest wavelength and the largest refractive index. It is deviated **most**.

### 9.2 Cause of Dispersion

- The basic cause of dispersion is that the **refractive index** of the material of the prism is **different for different colours** or wavelengths.
- Cauchy's formula gives the refractive index for the wavelength $\lambda$:

$$\boxed{\mu = A + \frac{B}{\lambda^{2}}}$$

Here $A$ and $B$ are constants of the material.

- As the refractive indices are different, the deviations are different. For a thin prism:

$$\delta \propto (\mu - 1)$$

> **Example:** Red colour has the maximum wavelength. Therefore its refractive index is minimum, and hence its deviation is minimum.

### 9.3 Refraction through a Prism

**(a) Calculation of Angle of Deviation**

A ray enters the prism at L with the angle of incidence $i_1$ and leaves it at M with the angle of emergence $i_2$. The angles inside the prism are $r_1$ and $r_2$. The normals at L and M meet at O.

- $\angle A$ = angle of the prism
- $\delta$ = **angle of deviation**, the angle between the incident ray and the emergent ray

1. The ray is turned at both faces:

$$\delta = (i_1 - r_1) + (i_2 - r_2) = i_1 + i_2 - (r_1 + r_2) \quad \text{— (1)}$$

2. In $\Delta OLM$:

$$\angle O + r_1 + r_2 = 180^\circ \quad \text{— (2)}$$

3. In the quadrilateral $ALOM$, the angles at L and M are $90^\circ$ each.

$$\angle O + \angle A = 180^\circ \quad \text{— (3)}$$

4. From (2) and (3):

$$\boxed{A = r_1 + r_2} \quad \text{— (4)}$$

5. Putting equation (4) in (1):

$$\boxed{\delta = i_1 + i_2 - A} \quad \text{— (5)}$$

**For a thin prism:**

1. For small angles, $\sin i \approx i$ and $\sin r \approx r$, so $\mu = \dfrac{\sin i}{\sin r}$ gives $i = \mu r$.
2. So $i_1 = \mu r_1$ and $i_2 = \mu r_2$.
3. Putting these values in equation (5):

$$\delta = \mu(r_1 + r_2) - A = \mu A - A$$

$$\boxed{\delta = A(\mu - 1)}$$

**(b) Angle of Minimum Deviation and Prism Formula**

The smallest angle of deviation of a prism is called the **angle of minimum deviation** ($\delta_m$).

1. A ray of light can follow the same path backwards. So every deviation occurs for **two angles of incidence**, $i_1$ and $i_2$, which can be interchanged.
2. Only at the minimum deviation is there just **one** angle of incidence. So there $i_1 = i_2 = i$, and then also $r_1 = r_2 = r$.
3. From equation (4):

$$A = 2r \quad \Rightarrow \quad r = \frac{A}{2}$$

4. From equation (5):

$$\delta_m = 2i - A \quad \Rightarrow \quad i = \frac{A + \delta_m}{2}$$

5. Putting these values in Snell's law $\mu = \dfrac{\sin i}{\sin r}$:

$$\boxed{\mu = \frac{\sin\left(\dfrac{A + \delta_m}{2}\right)}{\sin\left(\dfrac{A}{2}\right)}}$$

This is called the **prism formula**.

### 9.4 Graph between Angle of Incidence (i) and Angle of Deviation (δ)

- When the angle of incidence increases, the angle of deviation **first decreases**, becomes **minimum** for one particular angle of incidence, and **then increases**.

For a glass prism with $A = 60^\circ$ and $\mu = 1.5$:

| $i$ (degrees) | $\delta$ (degrees) |
|---|---|
| 30 | 47.1 |
| 35 | 41.0 |
| 40 | 38.5 |
| 45 | 37.4 |
| 50 | 37.2 |
| 55 | 37.7 |
| 60 | 38.9 |

The minimum deviation is $\delta_m = 37.2^\circ$ at $i = 48.6^\circ$.

When the prism is set in the position of minimum deviation:

- $i_1 = i_2 = i$
- $r_1 = r_2 = r$
- The ray inside the prism is **parallel to its base** (for an equilateral or isosceles prism).

### 9.5 Angular Dispersion (θ)

> **Definition:** The **difference between the deviations of the extreme colours**, violet and red, after passing through the prism is called **angular dispersion**.

1. Angular dispersion $\theta = \delta_V - \delta_R$
2. For a thin prism, $\delta = (\mu - 1)A$, so

$$\delta_V = (\mu_V - 1)A, \qquad \delta_R = (\mu_R - 1)A$$

3. Subtracting:

$$\delta_V - \delta_R = A[(\mu_V - 1) - (\mu_R - 1)]$$

$$\boxed{\theta = \delta_V - \delta_R = A(\mu_V - \mu_R)}$$

### 9.6 Dispersive Power (ω)

> **Definition:** The ratio of the **angular dispersion** between two colours to the **deviation of the mean ray** (yellow) is called the **dispersive power** of the prism.

$$\omega = \frac{\text{angular dispersion}}{\text{mean deviation}} = \frac{\delta_V - \delta_R}{\delta}$$

For a thin prism:

$$\omega = \frac{(\mu_V - \mu_R)A}{(\mu - 1)A}$$

$$\boxed{\omega = \frac{\mu_V - \mu_R}{\mu - 1}}$$

Here $\mu$ is the refractive index for the mean ray.

- For small prism angles, the dispersive power depends only on the **material** of the prism, not on its angle.
- It is zero in vacuum, nearly zero in air, and greater than zero in glass and other transparent materials.
- The dispersive power has **no unit**.

### 10.1 Simple Microscope

> **Definition:** A **simple microscope** is an instrument used for observing magnified images of small objects. It consists of **one converging lens of small focal length**.

The object is placed at the focus or between the focus and the lens. The image is **virtual, erect and magnified**.

**Magnifying power:**

1. When the final image is formed at the **least distance of distinct vision** ($D = 25$ cm):

$$\boxed{M = 1 + \frac{D}{f}}$$

2. When the final image is formed at **infinity**:

$$\boxed{M = \frac{D}{f}}$$

Here $f$ is the focal length of the lens.

### 10.2 Compound Microscope

> **Definition:** A **compound microscope** is a combination of two convex lenses, the **objective** and the **eyepiece**, separated by a distance.

- Both lenses have small focal lengths, but $f_o < f_e$. Here $f_o$ is the focal length of the objective and $f_e$ that of the eyepiece.
- The objective forms a **real, inverted and enlarged** image of the object. The eyepiece magnifies this image like a simple microscope.

**Magnifying power** (size only):

1. When the final image is formed at the **least distance of distinct vision**:

$$\boxed{M = \frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right)}$$

2. When the final image is formed at **infinity**:

$$\boxed{M = \frac{v_o}{u_o} \times \frac{D}{f_e}}$$

Here:

- $v_o$ = distance of the image from the objective
- $u_o$ = distance of the object from the objective

The final image is **inverted** with respect to the object.

### 10.3 Astronomical Telescope

> **Definition:** An **astronomical telescope** is a combination of two lenses, the **objective** and the **eyepiece**, separated by a distance. It is used for observing distinct images of **heavenly bodies** like stars and planets.

- The objective has a **large** focal length ($f_o$) and a large aperture. The eyepiece has a **small** focal length ($f_e$).

**Magnifying power** (size only):

1. When the final image is formed at the **least distance of distinct vision** ($D$):

$$\boxed{M = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)}$$

$$L = f_o + u_e$$

Here $L$ is the length of the telescope and $u_e$ is the distance of the image formed by the objective from the eyepiece.

2. When the final image is formed at **infinity** (normal adjustment):

$$\boxed{M = \frac{f_o}{f_e}}$$

$$\boxed{L = f_o + f_e}$$

**Conditions for a large magnifying power:**

- For a **telescope**, $f_o$ should be **large** and $f_e$ should be **small**.
- For a **microscope**, both $f_o$ and $f_e$ should be **small**, with $f_o < f_e$.
`;
