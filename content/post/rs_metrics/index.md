---
title: "Evaluation Metrics in Recommender Systems"
description: "Understanding evaluation metrics in recommender systems: from intuition and mathematical foundations to practical implementations."
slug: rs-metrics
date: 2026-12-02
image: /images/cover.jpg
categories:
    - Recommender Systems
tags:
    - Machine Learning
    - Evaluation Metrics
    - Information Retrieval
math: true
draft: false
---

## Introduction

Recommender systems are widely used in our daily lives. For example, YouTube recommends videos, Facebook recommends new friends, and Spotify recommends songs based on our interests.

The main goal of a recommender system is to suggest relevant items to users. However, building a recommender system is only one part of the problem. We also need to answer an important question: **How do we know if a recommender system is good?**

To answer this question, we need evaluation metrics. Different metrics measure different aspects of a recommender system. Some metrics measure how many relevant items are recommended, while others focus on the positions of these items in the recommendation list.

In this article, we will explore some common evaluation metrics in recommender systems, including Precision, Recall, Hit Rate, MRR, MAP, and NDCG. For each metric, we will discuss its intuition, mathematical definition, simple examples, and Python implementation.

By the end of this article, we should understand not only how to calculate these metrics but also when and why to use them. 


<!-- TODO:
- Background and motivation.
- Why do we need evaluation metrics?
- Why is conventional accuracy insufficient?
- Objectives and scope of this article.
-->
## Problem Formulation

Before learning about evaluation metrics, we need to understand some basic concepts in recommender systems.

### What is a Recommender System?

A recommender system is a system that suggests items to users based on their interests, preferences or past interactions.

There are three basic components in a recommender system:

- User: A person who receives recommendations.
- Item: An object that can be recommended, such as a movie, a song, or a product.
- Interaction: An action between a user and an item, such as watching a movie, clicking on a product, or rating a song.
### User Feedback

To understand user preferences, recommender systems collect feedback from users. User feedback can be divided into two main types: explicit feedback and implicit feedback.

#### Explicit Feedback

Explicit feedback is information that users directly provide about their preferences. 

For example:
- Rating a movie from 1 to 5 stars.
- Liking or disliking a video.
- Giving a product a positive or negative review.

#### Implicit Feedback

Implicit feedback is information collected from user behavior.

For example:

- Watching a video.
- Clicking on a product.
- Listening to a song.
- Purchasing an item.

Unlike explicit feedback, implicit feedback does not directly tell us how much a user likes an item. For example, a user may watch a video without actually liking it. 

Similarly, if a user has never interacted with an item, it does not necessarily mean that the user dislikes it.
### Recommendation Tasks

In this article, we will focus on two common recommendation tasks.

#### Rating Prediction

The goal of rating prediction is to predict the rating that a user would give to an item.

For example, suppose a user has rated several movies:

| Movie   | Actual Rating | Predicted Rating |
| ------- | ------------: | ---------------: |
| Movie A | 5             | 4.8              |
| Movie B | 3             | 3.5              |
| Movie C | 4             | 3.9              |

To evaluate the model, we measure the difference between the actual ratings and the predicted ratings.

Common metrics for this task include MAE, MSE, and RMSE.

#### Top-K Recommendation

The goal of Top-K recommendation is to recommend a ranked list of K items to a user.

For example, suppose a model recommends five movies:

| Rank | Recommended Item | Relevant |
|---:|---|---|
| 1 | Movie A | No |
| 2 | Movie B | Yes |
| 3 | Movie C | No |
| 4 | Movie D | Yes |
| 5 | Movie E | No |

To evaluate this recommendation list, we may want to answer several questions:

- How many recommended items are relevant?
- How many relevant items are missing?
- How early does the first relevant item appear?
- Are relevant items placed near the top of the list?

Different evaluation metrics help us answer these questions.

### Mathematical Notation

Throughout this article, we will use the following mathematical notation:

| Notation | Description |
|---|---|
| $U$ | The set of users |
| $I$ | The set of items |
| $u$ | A user |
| $i$ | An item |
| $K$ | The number of recommended items |
| $r_{ui}$ | The actual rating of item $i$ given by user $u$ |
| $\hat{r}_{ui}$ | The predicted rating of item $i$ for user $u$ |
| $G_u$ | The set of ground-truth relevant items for user $u$ |
| $R_u^K$ | The ranked list of top-K recommended items for user $u$ |
| $\mathrm{rel}_u(i)$ | The relevance of item $i$ to user $u$ |

The ground truth represents the items that are considered relevant based on the evaluation data.

### Relevance

Relevance describes how relevant an item is to a user. In recommendation tasks, we commonly use two types of relevance.

#### Binary Relevance

An item is either relevant or non-relevant.

$$
\mathrm{rel}_u(i) =
\begin{cases}
1, & \text{if item } i \text{ is relevant} \\
0, & \text{otherwise}
\end{cases}
$$

#### Graded Relevance

Instead of using only 0 and 1, graded relevance allows us to represent different levels of relevance.

For example:

| Relevance Score | Meaning |
|---:|---|
| 0 | Not relevant |
| 1 | Slightly relevant |
| 2 | Relevant |
| 3 | Highly relevant |

Graded relevance is useful when some items are more relevant than others.

Understanding relevance is important because different evaluation metrics may use different types of relevance.

## Taxonomy of Evaluation Metrics

There are many ways to evaluate a recommender system. Depending on what we want to measure, we can divide evaluation metrics into four common groups.

### Rating Prediction Metrics

These metrics measure how close the predicted ratings are to the actual ratings.

Common metrics include:

- Mean Absolute Error (MAE)
- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)

### Ranking Metrics

These metrics evaluate the quality of a ranked recommendation list. They measure whether relevant items are recommended and, for some metrics, whether these items appear near the top of the list.

Common metrics include:

- Precision
- Recall
- F1-score
- Hit Rate (HR)
- Mean Reciprocal Rank (MRR)
- Mean Average Precision (MAP)
- Normalized Discounted Cumulative Gain (NDCG)

### Beyond-Accuracy Metrics

Accuracy is important, but it is not the only factor that makes a recommender system useful.

For example, a system may always recommend popular movies that match a user's interests. However, the user may also want to discover new and different movies. 

Common beyond-accuracy metrics include:

- **Coverage:** How many different items can the system recommend?
- **Diversity:** How different are the recommended items from each other?
- **Novelty:** How new or unfamiliar are the recommended items to the user?
- **Serendipity:** How unexpected and useful are the recommended items?

### Online Evaluation Metrics

Unlike offline evaluation, online evaluation measures how users interact with a recommender system in the real world.

Common online metrics include:

- Click-Through Rate (CTR)
- Conversion Rate (CVR)
- User Retention

In this article, we will mainly focus on rating prediction metrics and ranking metrics. 

## Rating Prediction Metrics

As mentioned earlier, the goal of rating prediction is to predict the rating that a user would give to an item.

To evaluate a rating prediction model, we need to measure the difference between the actual ratings and the predicted ratings.

Let us reuse the example from the previous section:

| Movie | Actual Rating | Predicted Rating | Error |
|---|---:|---:|---:|
| Movie A | 5 | 4.8 | 0.2 |
| Movie B | 3 | 3.5 | -0.5 |
| Movie C | 4 | 3.9 | 0.1 |

### Mean Absolute Error (MAE)

Mean Absolute Error (MAE) measures the average absolute difference between the actual ratings and the predicted ratings.

**Mathematical Definition**

$$
\mathrm{MAE} = \frac{1}{N}\sum_{(u,i)\in T}|r_{ui}-\hat{r}_{ui}|
$$

Where:

- $T$: The set of user-item pairs in the test set with known ratings.
- $N$: The number of rating predictions in the test set.
- $r_{ui}$: The actual rating.
- $\hat{r}_{ui}$: The predicted rating.

**Example**

$$
\mathrm{MAE} = \frac{|5-4.8|+|3-3.5|+|4-3.9|}{3}
$$

$$
\mathrm{MAE} \approx 0.267
$$

This means that, on average, the predicted ratings differ from the actual ratings by about 0.267 rating points.

A lower MAE indicates more accurate predictions.

### Mean Squared Error (MSE)

Mean Squared Error (MSE) measures the average squared difference between the actual ratings and the predicted ratings.

Unlike MAE, MSE squares each error before calculating the average. Therefore, large errors have a greater impact on MSE.

**Mathematical Definition**

$$
\mathrm{MSE} = \frac{1}{N}\sum_{(u,i)\in T}(r_{ui}-\hat{r}_{ui})^2
$$

**Example**

$$
\mathrm{MSE} = \frac{(5-4.8)^2+(3-3.5)^2+(4-3.9)^2}{3}
$$

$$
\mathrm{MSE} = 0.1
$$

A lower MSE indicates more accurate predictions in terms of squared error.

### Root Mean Squared Error (RMSE)

Root Mean Squared Error (RMSE) is the square root of MSE.

One advantage of RMSE is that it has the same unit as the original ratings, making it easier to interpret than MSE.

**Mathematical Definition**

$$
\mathrm{RMSE} = \sqrt{\frac{1}{N}\sum_{(u,i)\in T}(r_{ui}-\hat{r}_{ui})^2}
$$

**Example**

$$
\mathrm{RMSE} = \sqrt{0.1} \approx 0.316
$$

Like MSE, RMSE is more sensitive to large errors than MAE.

### Comparison of MAE, MSE, and RMSE

| Metric | Result | Sensitive to Large Errors | Original Rating Unit |
|---|---:|---|---|
| MAE | 0.267 | Less sensitive | Yes |
| MSE | 0.100 | More sensitive | No |
| RMSE | 0.316 | More sensitive | Yes |

All three metrics are error-based metrics. Their minimum value is zero, which means that all predicted ratings are equal to the actual ratings.

However, accurate rating predictions do not always lead to better recommendations. These metrics do not directly measure whether relevant items appear at the top of a recommendation list.

To evaluate the quality of a ranked recommendation list, we need another group of metrics: Top-K Ranking Metrics.

## Top-K Ranking Metrics

*To be continued...*

### A Running Example

### Precision@K

### Recall@K

### F1-score@K

### Hit Rate (HR@K)

### Mean Reciprocal Rank (MRR@K)

### Mean Average Precision (MAP@K)

### Normalized Discounted Cumulative Gain (NDCG@K)

#### Cumulative Gain (CG)

#### Discounted Cumulative Gain (DCG)

#### Ideal Discounted Cumulative Gain (IDCG)

#### Normalized Discounted Cumulative Gain (NDCG)

## Comparing Evaluation Metrics

### Comparison Table

### The Importance of Ranking Positions

### The Impact of K

## Evaluation in Sequential Recommendation

### Next-Item Prediction

### Relationships Between Metrics

## Practical Considerations

## Conclusion

## References
