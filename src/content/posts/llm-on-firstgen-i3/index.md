---
title: "LLM on a 1st gen mobile CPU: Benchmarking llama.cpp Without AVX"
published: 2026-12-26
description: "A mini series where I document running modern open-weight AI models on an 1st gen i3 laptop. This blog focuses on compiling llama.cpp to my CPU to run and benchmark quantized LLMs like SmolLm2 with sub-2B parameters."
image: "image.png"
tags: [Artificial Intelligence, Large Language Model, llama.cpp, Local AI, Legacy Hardware, Open Source]
category: "Laboratory"
draft: true
lang: "en"
---

Running modern AI models demands massive computing power and the latest hardware for it to become practical in daily-use cases. But what if, a consumer laptop from 2010 with an entry-level CPU run the same modern models? Would it work or would it pass out like a victorian-era child experiencing social media for the first time.

# Hardware Introduction

I will be running modern large language models on my **Dell Vostro 3700** boasting an **Intel Core i3-370M @ 2.40Ghz with 8GB of RAM**. The i3-370M is a _1st generation mobile processor_ released on June 2010. It has 2 physical cores with 4 threads and supports 8GB of DDR3 memory. Being a processor from the 1st generation built on the Arrandale architecture, it lacks AVX/AVX2 support in which is essential and even necessary for Machine Learning and AI LLM to perform operations faster. Hence we will be leaning on the old **SSE4 instruction set** for inference. This is what we're running a GPT AI on, with llama.cpp as our engine.

## why the instruction set matters?

Idk either, im not a prodigy with a computer science degree at 17 ~~yet~~. But here's my wisdom:

 **SSE4 (Streaming SIMD Extensions 4)**: imagine a kid that can only do maths with four numbers. Is only good at watching videos.<br>
 **AVX (Advanced Vector Extensions)**: that same kid but does maths faster and double the numbers SSE4 can do. Can edit videos, make audio processing works, and 3d modelling.<br>
 **AVX2**: AVX but better. duh
<br>
(if it wasnt obvious, these are all oversimplfied analogies and examples)
<br><br>
Our CPU? *Only SSE4*. Modern apps struggle with compatibility and some straight up calls us illegal (`SIGILL` and `Illegal Instruction` errors), as these apps assumes the CPU has AVX or AVX2 instruction sets. [My prior blog tackled this topic and how pain in the ass it was to do software development]()
<br><br>
So if our instruction set is the most inferior for running heavy software and math operations, how can it run a whole modern AI chatbot with millions/billions of inferences and operations involving vectors and matrices and all that stuff... on itself? 

# Building llama.cpp

Let's build llama.cpp from source in order for our engine to compile based on our CPU

:::steps[Build Instructions]
1. **Cloning the official repository.**

    ::github{repo="ggml-org/llama.cpp"}
    ```bash
    git clone https://github.com/ggml-org/llama.cpp
    cd llama.cpp
    ```

2. Explicitly enable SSE4.2 and turn off all other instruction sets we dont need / dont support.

    ```bash
    cmake -B build \
        -DCMAKE_BUILD_TYPE=Release \
        -DGGML_NATIVE=OFF \
        -DGGML_SSE42=ON \
        -DGGML_AVX=OFF \
        -DGGML_AVX2=OFF \
        -DGGML_BMI2=OFF \
        -DGGML_FMA=OFF \
        -DGGML_F16C=OFF
    ```
3. Compiling time.
    ```bash
    cmake --build build --config Release -j2
    ```
:::

# Benchmarks on llama-bench

Command: 
```bash
./build/bin/llama-bench -m models/smollm2-360m-instruct-q8_0.gguf -p 128,512 -n 38,128 -r 5 -t 2
```

| model                          |       size |     params | backend    | threads |            test |                  t/s |
| ------------------------------ | ---------: | ---------: | ---------- | ------: | --------------: | -------------------: |
| llama 3B Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           pp128 |          7.30 ± 0.91 |
| llama 3B Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           pp512 |          7.54 ± 0.04 |
| llama 3B Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |            tg38 |          5.59 ± 0.39 |
| llama 3B Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           tg128 |          4.32 ± 0.93 |

build: 5f8595928 (13685)
