---
title: "LLMs on a 1st Generation i3 CPU: Benchmarking llama.cpp Without AVX"
published: 2026-12-26
description: "A series where I run modern open-weight AI on legacy laptops. This blog focuses on compiling llama.cpp to my CPU to run and benchmark quantized SmolLm2 with sub-2B parameters."
image: "image.png"
tags: [AI, Local AI, Small Language Model (SLM), llama.cpp, Legacy Hardware, Large Language Model (LLM), Open Source]
category: "Laboratory"
draft: false
lang: "en"
---

Running modern AI models demands massive computing power and the latest hardware for it to become practical in daily-use cases. But what if, a consumer laptop from 2010 with an entry-level CPU run the same modern models? Would it work or would it pass out like a victorian-era child experiencing social media for the first time.

[Skip to this part if you only care about the benchmark results](#benchmarks-on-llama-bench)

# Hardware Introduction

I will be running modern large language models on my **Dell Vostro 3700** boasting an **Intel Core i3-370M @ 2.40Ghz with 8GB of RAM**. <br>
The i3-370M is a _1st generation mobile processor_ released on June 2010. It has 2 physical cores with 4 threads and supports up to 8GB of DDR3 memory. Being a processor from the 1st generation built on the Arrandale architecture, it lacks AVX/AVX2 support in which is essential and even necessary for Machine Learning and AI LLM to perform operations faster. 

Hence we will be leaning on the old **SSE4.2 instruction set** for inference. This is what we're running a GPT AI on, with llama.cpp as our engine.

<details>
<summary> Why the instruction set matters? </summary>

Idk either, im not a prodigy with a computer science degree at 17 ~~yet~~. But here's my unfiltered wisdom:

 **SSE4 (Streaming SIMD Extensions 4)**: imagine a kid that can only do maths with four numbers at once. Is only good at watching videos.<br>
 **AVX (Advanced Vector Extensions)**: that same kid but does maths faster and double the numbers SSE4 can do. Can edit videos, make audio processing works, and 3d modelling.<br>
 **AVX2**: AVX but better. duh
<br>
(if it wasnt obvious, these are all oversimplfied analogies and examples)
<br><br>
Our CPU? ==Only SSE4=={.tip}. Modern apps struggle with compatibility and some straight up calls us illegal (`SIGILL` and `Illegal Instruction` errors), as these apps assumes the CPU has AVX or AVX2 instruction sets. [My prior blog tackled on this topic and how pain it was to do software development]()
<br><br>
So if our instruction set is the most inferior for running heavy software and math operations, how can it run a whole modern AI chatbot with millions/billions of inferences and operations involving vectors and matrices and all that stuff... on itself? 
</details>

# Building llama.cpp

Let's build llama.cpp from source in order for our engine to compile a clean **CPU-only binary** thus removing unwanted GPU backends which are useless for this use-case.
I am using Fedora Linux 44 as my operating system for this activity.

:::steps[Build Instructions]
1. **Cloning the official repository.**

    ::github{repo="ggml-org/llama.cpp"}
    ```bash
    git clone https://github.com/ggml-org/llama.cpp
    cd llama.cpp
    ```

2. **Explicitly enable SSE4.2 and turn off all other instruction sets we dont need / dont support.**

    `DCGML_NATIVE=OFF` prevents cmake from auto-detecting ~~or making assumptions about~~ our processor (`-march=native`), trading off real speed. But setting `-DGGML_SSE42=ON` takes back that trade off since this is what our processor supports anyway (SSE4.2).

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
3. **Compilin' time**.

    The `-j` argument makes our compilation faster by running multiple jobs in parallel. 2 is not the limit but we need to be gentler on our elderly CPU.
    ```bash
    cmake --build build --config Release -j2
    ```
4. **Check the compiled llama.cpp if it runs.**

    This confirms we are running `llama-cli` from the build source (`/llama.cpp/buil/bin/`) and not with any pre-built binaries.
    ```bash
    ./build/bin/llama-cli --version
    ```
    **Output:**
    ```bash
    version: 1.2.0-dev (build 13685, commit 5f8595928)
    built with GNU 16.2.1 for Linux x86_64
    ```
    We can also confirm by running `./build/bin/llama-cli -m /model-file.gguf` and see if there are any errors present (there should be none and it won't ask for any missing drivers or extensions)


    Our i3-370M can also host the web server and API by `./build/bin/llama-server -m /model-file.gguf -t 2 -c 1024`. No errors or warnings should also be present when running this. 
:::

# Benchmarks on llama-bench

We will be using SmolLm2 with 360M parameters and quantized at 8 bits for our frst benchmark.
[Huggingface link](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct).
Then test the flagship SmolLm2 with 1.7B parameters, quantized at 4 bits.
[Huggingface link](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct).

We will be testing using the following arguments:
- `-p 128, 512` Prompt Processing. Sets the number of prompt tokens that the model "reads". `128` for short prompts and `512` to test medium prompts.
- `-n 38, 128` Token Generation. Lets the model generate the exact number of tokens (`38` tokens, then `128` tokens)
- `-r 5` Repetitions. Does the benchmark five times for precise results.
- `-t 2` The number of cores to use. In this case, our CPU only has 2 physical cores.

## SmolLM2 with 360M Parameters

**Command:**
```bash
./build/bin/llama-bench -m /models/smollm2-360m-instruct-q8_0.gguf -p 128,512 -n 38,128 -r 5 -t 2
```

**Output:**

| model                          |       size |     params | backend    | threads |            test |                  t/s |
| ------------------------------ | ---------: | ---------: | ---------- | ------: | --------------: | -------------------: |
| SmolLM2-360M Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           pp128 |          7.30 ± 0.91 |
| SmolLM2-360M Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           pp512 |          7.54 ± 0.04 |
| SmolLM2-360M Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |            tg38 |          5.59 ± 0.39 |
| SmolLM2-360M Q8_0                  | 366.80 MiB |   361.82 M | CPU        |       2 |           tg128 |          4.32 ± 0.93 |

`build: 5f8595928 (13685)`

Surprisingly, the AI model can read prompts and generate answers matching that of normal human reading speed on an ancient CPU not designed for this type of stuff.

## Flagship SmolLM2 with 1.7B Parameters

**Command:**
```bash
./build/bin/llama-bench -m /models/smollm2-1.7b-instruct-q4_k_m.gguf -p 128,512 -n 38,128 -r 5 -t 2
```

**Output:**
| model                          |       size |     params | backend    | threads |            test |                  t/s |
| ------------------------------ | ---------: | ---------: | ---------- | ------: | --------------: | -------------------: |
| SmolLM2-1.7B Q4_K - Medium         | 1005.01 MiB |     1.71 B | CPU        |       2 |           pp128 |          0.76 ± 0.02 |
| SmolLM2-1.7B Q4_K - Medium         | 1005.01 MiB |     1.71 B | CPU        |       2 |           pp512 |          0.77 ± 0.01 |
| SmolLM2-1.7B Q4_K - Medium         | 1005.01 MiB |     1.71 B | CPU        |       2 |            tg38 |          0.68 ± 0.00 |
| SmolLM2-1.7B Q4_K - Medium         | 1005.01 MiB |     1.71 B | CPU        |       2 |           tg128 |          0.67 ± 0.00 |

`build: 5f8595928 (13685)`

It is noticeable how much our CPU fell off when running 1B parameter models. Down from single digit speeds to over less than a second in processing and generating 1 token.

We can see that the **360M model** is approximately:
- **9.6×** faster at processing prompts at 128 tokens (`pp128`).
- **9.8×** faster at processing prompts at 512 tokens (`pp5121`).
- **8.2×** faster at generating 38 tokens (`tg38`).
- **6.4×** faster at generating 128 tokens (`tg128`).

Compared to the **1.7B model** .

A very substantial difference in performance.

# Takeaways 

It is clear that our **i3-370M** can run and even self-host AI models, however models larger than 1B parameters may be impractical for productivity. 
Practicality-wise, sub 2B or 1B parameter models are only best at summarizing or transforming texts. So if you want a nice text processor and have an aging hardware lying around, it is time to recycle that e-waste ;D. 

With the current limited technology of my time of writing this, I'm optimistic about how Small Language Models (SLM) might excel enough in reasoning and real-world knowledge in the near future.


I'll discuss soon in my next blogs on how to optimize and push this 1st Generation hardware to host more sub-2b models and Large Language Models efficiently and faster.