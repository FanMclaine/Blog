---
title: Running LLM on a 1st gen mobile CPU: Building and benchmarking llama.cpp Without AVX
published: 2026-12-26
description: "A mini series where I document running modern open-weight LLMs on an 1st gen i3 laptop. This blog focuses on compiling llama.cpp to my CPU's specific needs to run quantized LLMs like SmolLm2 with sub-2B parameters."
image:
tags:
  [
    Artificial Intelligence,
    Large Language Model,
    llama.cpp,
    Local AI,
    Legacy Hardware,
    Open Source,
  ]
category: "LabBook"
draft: true
lang: "en"
---

Running modern AI models demands massive computing power and the latest hardware for it to become practical in daily-use cases. But what if, a consumer laptop from 2010 with an entry-level CPU run the same modern models? Would it work or would it pass out like a victorian-era child experiencing social media for the first time.

# Hardware Introduction

I will be running modern large language models on my **Dell Vostro 3700** boasting an Intel Core i3-370M @ 2.40Ghz with 8GB of RAM. The i3-370M is a 1st generation mobile processor released on June 2010. It has 2 physical cores with 4 threads and a memory support of only 8GB of DDR3 memory. Being a processor from the 1st generation built on the Arrandale architecture, it lacks AVX/AVX2 support in which is essential for Machine Learning and AI to perform operations faster. Hence we will be leaning on the old **SSE4 instruction set** for inference. This is what we're running a GPT AI on, with llama.cpp as our engine.

## why the instruction set matters?

Idk either, im not a prodigy with a computer science degree at 17 ~~yet~~. But here's my wisdom:

**SSE4 (Streaming SIMD Extensions 4)**: kid that can only do maths with four numbers. Is only good at watching videos.
**AVX (Advanced Vector Extensions)**: kid that does maths faster and double the numbers SSE4 can do. Can edit videos, make audio processing works, and 3d modelling.
**AVX2**: AVX but better. duh
(if it wasnt obvious, these are all oversimplfied analogies and examples...)
<br><br>
Our CPU? *Only SSE4*. Modern apps struggle with compatibility and some straight up calls us illegal (`SIGILL` and `Illegal Instruction` errors), as most modern apps assumes the CPU has AVX or AVX2 instruction sets. [My prior blog tackled this topic and how pain in the ass it was to do software development]()
<br><br>
So if our instruction set is the most inferior for running heavy software and math operations, how can it run a whole modern AI chatbot with millions/billions of inferences and operations involving vectors and matrices and all that stuff... on itself? 