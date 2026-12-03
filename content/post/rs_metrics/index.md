---
title: "Evaluation Metrics in Recommender Systems"
description: "Understanding evaluation metrics in recommender systems: from intuition and mathematical foundations to practical examples."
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

Recommender systems are widely used in our daily lives. For example, YouTube recommends videos, Facebook suggests people you may know, and Spotify recommends songs based on our interests.

The main goal of a recommender system is to suggest relevant items to users. However, building a recommender system is only one part of the problem. We also need to answer an important question: **How do we know if a recommender system is good?**

To answer this question, we need evaluation metrics. Different metrics measure different aspects of a recommender system. Some metrics measure how many relevant items are recommended, while others focus on the positions of these items in the recommendation list.

In this article, we will explore some common evaluation metrics in recommender systems. We will focus on rating prediction metrics, such as MAE, MSE, and RMSE, and ranking metrics, such as Precision, Recall, F1-score, Hit Rate, MRR, MAP, and NDCG. We will discuss their intuition, mathematical definitions, simple examples, and practical use cases.

By the end of this article, we should understand not only how to calculate these metrics but also when and why to use them.

## Problem Formulation

Before learning about evaluation metrics, we need to understand some basic concepts in recommender systems.

### What is a Recommender System?

A recommender system suggests items to users based on their interests, preferences, or past interactions.

There are three basic components in a recommender system:

- **User:** A person who receives recommendations.
- **Item:** An object that can be recommended, such as a movie, a song, or a product.
- **Interaction:** An action between a user and an item, such as watching a movie, clicking on a product, or rating a song.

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
| \(U\) | The set of users |
| \(I\) | The set of items |
| \(u\) | A user |
| \(i\) | An item |
| \(K\) | The number of recommended items |
| \(r_{ui}\) | The actual rating of item \(i\) given by user \(u\) |
| \(\hat{r}_{ui}\) | The predicted rating of item \(i\) for user \(u\) |
| \(G_u\) | The set of ground-truth relevant items for user \(u\) |
| \(R_u^K\) | The ranked list of top-K recommended items for user \(u\) |
| \(i_{u,j}\) | The recommended item at position \(j\) for user \(u\) |
| \(\mathrm{rel}_u(i)\) | The relevance of item \(i\) to user \(u\) |
| \(T\) | The set of user-item pairs in the test set with known ratings |
| \(N\) | The number of pairs in \(T\) |
| \(U_{\mathrm{eval}}\) | The set of evaluated users |

For ranking tasks, the ground truth represents the items that are considered relevant based on the evaluation data. Items without a positive label are treated as non-relevant in binary evaluation, but this does not necessarily mean that the user dislikes them.

### Relevance

Relevance describes how well an item matches a user's interests or needs. In recommendation tasks, we commonly use two types of relevance.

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

There are many ways to evaluate a recommender system. Depending on what we want to measure, we can divide evaluation metrics into four common groups. These groups are not mutually exclusive, but they help us understand different aspects of recommendation quality. For a broader discussion of evaluation in recommender systems, see [1].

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

- **Item Coverage:** What proportion of the item catalog is recommended across users?
- **Diversity:** How different are the recommended items from each other?
- **Novelty:** How new or unfamiliar are the recommended items to the user?
- **Serendipity:** How unexpected and useful are the recommended items?

### Online Evaluation Metrics

Unlike offline evaluation, which uses previously collected data, online evaluation measures how users interact with a recommender system in the real world.

Common online metrics include:

- Click-Through Rate (CTR)
- Conversion Rate (CVR)
- User Retention

In this article, we will mainly focus on rating prediction metrics and ranking metrics.

## Rating Prediction Metrics

As mentioned earlier, the goal of rating prediction is to predict the rating that a user would give to an item.

To evaluate a rating prediction model, we need to measure the difference between the actual ratings and the predicted ratings.

Let us reuse the example from the previous section:

| Movie | Actual Rating | Predicted Rating | Error (Actual − Predicted) |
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

- \(T\): The set of user-item pairs in the test set with known ratings.
- \(N = \lvert T\rvert\): The number of user-item pairs in the test set.
- \(r_{ui}\): The actual rating.
- \(\hat{r}_{ui}\): The predicted rating.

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

All three metrics are error-based metrics. Their minimum value is zero, which is achieved when all predicted ratings are equal to the actual ratings. Lower values are better for all three metrics.

However, accurate rating predictions do not always lead to better recommendations. These metrics do not directly measure whether relevant items appear at the top of a recommendation list.

To evaluate the quality of a ranked recommendation list, we need another group of metrics: Top-K Ranking Metrics.

## Top-K Ranking Metrics

Unlike rating prediction metrics, ranking metrics evaluate the quality of a recommendation list.

Instead of measuring the difference between actual ratings and predicted ratings, we want to know whether recommended items are relevant to the user and whether relevant items appear near the top of the list.

### A Running Example

Before introducing each metric, let us consider a simple example.

Suppose we have a user \(u\) and a set of items:

$$
I = \{A, B, C, D, E, F, G, H\}
$$

The ground-truth relevant items for this user are:

$$
G_u = \{B, D, F\}
$$

Suppose three recommendation models generate different Top-5 recommendation lists.

| Rank | Model A | Model B | Model C |
|---:|:---:|:---:|:---:|
| 1 | A | **B** | A |
| 2 | **B** | **D** | C |
| 3 | C | A | **B** |
| 4 | **D** | C | **D** |
| 5 | E | E | **F** |

The items in bold are relevant items.

From this example, we can observe that:

- Model A recommends two relevant items.
- Model B also recommends two relevant items, but places them at higher positions.
- Model C recommends all three relevant items, but places them near the end of the list.

Which model is better?

The answer depends on what we want to measure. Different evaluation metrics may give us different answers.

We will use this example throughout the following sections.

We assume that K is a positive integer and that each top-K recommendation list contains exactly K distinct eligible items. All ground-truth relevant items are assumed to be eligible for recommendation.

We use binary relevance for Precision, Recall, F1-score, Hit Rate, MRR, and MAP. NDCG can also work with graded relevance.

We use the notation \(R_u^K\) for the ranked list, and treat it as a set when calculating intersections. For the ranking examples and comparisons in this article, we evaluate only users with at least one ground-truth relevant item. We also assume that the evaluation set is not empty.

Unless otherwise stated, each evaluated user has one recommendation list. We will discuss averaging over users and evaluation examples later in the article.

### Precision@K

Precision@K measures the proportion of relevant items among the top-K recommended items.

In other words, it answers the following question:

> Among the K recommended items, how many are relevant?

**Mathematical Definition**

$$
\mathrm{Precision@K}(u) =
\frac{|R_u^K \cap G_u|}{K}
$$

Where:

- \(R_u^K\): The top-K recommended items for user \(u\).
- \(G_u\): The set of ground-truth relevant items.
- \(K\): The number of recommended items.
- \(|R_u^K \cap G_u|\): The number of relevant items in the recommendation list.

For this calculation, the order of the recommended items does not affect the score.

**Example**

For Model A, we have:

$$
R_u^5 = [A, B, C, D, E]
$$

$$
R_u^5 \cap G_u = \{B, D\}
$$

Therefore:

$$
\mathrm{Precision@5}(u) = \frac{2}{5} = 0.4
$$

This means that 40% of the recommended items are relevant.

Similarly, we can calculate Precision@5 for all three models:

| Model | Precision@5 |
|---|---:|
| Model A | 0.4 |
| Model B | 0.4 |
| Model C | 0.6 |

**Discussion**

Precision@K has a value between 0 and 1. A higher Precision@K means that a larger proportion of the recommended items are relevant.

However, Precision@K does not consider the positions of relevant items within the top-K recommendation list.

For example, Model A and Model B have the same Precision@5, even though Model B places relevant items at higher positions.

### Recall@K

Recall@K measures the proportion of ground-truth relevant items that appear in the top-K recommendation list.

It answers the following question:

> Among all relevant items, how many are successfully recommended?

**Mathematical Definition**

$$
\mathrm{Recall@K}(u) =
\frac{|R_u^K \cap G_u|}{|G_u|}
$$

Where:

- \(|R_u^K \cap G_u|\): The number of relevant items in the recommendation list.
- \(|G_u|\): The total number of ground-truth relevant items.

Here, we assume that the user has at least one ground-truth relevant item.

**Example**

For Model A, there are two relevant items in the recommendation list and three relevant items in the ground truth.

Therefore:

$$
\mathrm{Recall@5}(u) = \frac{2}{3} \approx 0.667
$$

This means that the model successfully recommends about 66.7% of the ground-truth relevant items.

| Model | Recall@5 |
|---|---:|
| Model A | 0.667 |
| Model B | 0.667 |
| Model C | 1.000 |

**Discussion**

Recall@K has a value between 0 and 1.

A Recall@K of 1 means that all ground-truth relevant items appear in the recommendation list. If there are more than K relevant items, Recall@K cannot reach 1.

Like Precision@K, Recall@K does not consider the positions of relevant items.

Although Precision and Recall use the same numerator, they have different denominators.

- Precision focuses on the recommended items.
- Recall focuses on the ground-truth relevant items.

### F1-score@K

Precision and Recall measure two different aspects of a recommendation list.

Sometimes, we want a single metric that considers both Precision and Recall. F1-score is one way to achieve this goal.

F1-score is the harmonic mean of Precision and Recall.

**Mathematical Definition**

$$
\mathrm{F1@K}(u) =
2 \times
\frac{
\mathrm{Precision@K}(u) \times \mathrm{Recall@K}(u)
}{
\mathrm{Precision@K}(u) + \mathrm{Recall@K}(u)
}
$$

If both Precision and Recall are zero, F1-score is defined as zero.

**Example**

For Model A, we have:

$$
\mathrm{Precision@5}(u) = \frac{2}{5}
$$

$$
\mathrm{Recall@5}(u) = \frac{2}{3}
$$

Therefore:

$$
\mathrm{F1@5}(u) =
2 \times
\frac{\frac{2}{5} \times \frac{2}{3}}
{\frac{2}{5} + \frac{2}{3}}
= 0.5
$$

| Model | F1-score@5 |
|---|---:|
| Model A | 0.500 |
| Model B | 0.500 |
| Model C | 0.750 |

**Discussion**

F1-score has a value between 0 and 1.

A high F1-score requires both Precision and Recall to be high.

However, since neither Precision nor Recall considers ranking positions, F1-score also does not consider the positions of relevant items.

### Hit Rate (HR@K)

Sometimes, we only want to know whether the recommendation list contains at least one relevant item.

Hit Rate measures how often a recommender system successfully recommends at least one relevant item.

It answers the following question:

> Is there at least one relevant item in the top-K recommendation list?

**Mathematical Definition**

For an individual user, we define a hit as:

$$
\mathrm{Hit@K}(u) =
\begin{cases}
1, & |R_u^K \cap G_u| > 0 \\
0, & \text{otherwise}
\end{cases}
$$

Hit Rate is the proportion of evaluated users who receive at least one relevant item.

$$
\mathrm{HR@K} =
\frac{1}{|U_{\mathrm{eval}}|}
\sum_{u \in U_{\mathrm{eval}}}
\mathrm{Hit@K}(u)
$$

Where:

- \(U_{\mathrm{eval}}\): The set of evaluated users.
- \(|U_{\mathrm{eval}}|\): The total number of evaluated users.
- \(\mathrm{Hit@K}(u)\): Whether user \(u\) receives at least one relevant item.

**Example**

In our running example, all three models recommend at least one relevant item.

| Model | Hit@5 |
|---|---:|
| Model A | 1 |
| Model B | 1 |
| Model C | 1 |

Now, suppose we evaluate a recommendation model on four users:

| User | Number of Relevant Items Recommended | Hit@5 |
|---|---:|---:|
| User 1 | 2 | 1 |
| User 2 | 0 | 0 |
| User 3 | 1 | 1 |
| User 4 | 3 | 1 |

The Hit Rate is:

$$
\mathrm{HR@5} = \frac{1+0+1+1}{4} = 0.75
$$

This means that 75% of the evaluated users receive at least one relevant item.

**Discussion**

Hit Rate has a value between 0 and 1.

It is a simple and useful metric, especially when each evaluation example has only one ground-truth relevant item.

However, Hit Rate does not consider how many relevant items are recommended or where they appear in the recommendation list.

For example, recommending one relevant item and recommending three relevant items both result in a hit of 1.

### Mean Reciprocal Rank (MRR@K)

As we discussed earlier, Precision, Recall, F1-score, and Hit Rate do not consider the positions of relevant items in a recommendation list.

However, users may prefer to find relevant items as early as possible.

Mean Reciprocal Rank (MRR) measures how early the first relevant item appears in a recommendation list.

It answers the question:

> How early can a user find the first relevant item?

**Mathematical Definition**

Before introducing MRR, we need to understand Reciprocal Rank (RR).

For an individual user, Reciprocal Rank is the inverse of the position of the first relevant item.

$$
\mathrm{RR@K}(u) =
\begin{cases}
\frac{1}{p_u}, & \text{if a relevant item appears in the top-K list} \\
0, & \text{otherwise}
\end{cases}
$$

Where:

- \(p_u\): The position of the first relevant item for user \(u\), starting from 1.
- \(K\): The number of recommended items.

Mean Reciprocal Rank is the average Reciprocal Rank across all evaluated users.

$$
\mathrm{MRR@K} =
\frac{1}{|U_{\mathrm{eval}}|}
\sum_{u \in U_{\mathrm{eval}}}
\mathrm{RR@K}(u)
$$

**Example**

Let us reuse our running example.

| Rank | Model A | Model B | Model C |
|---:|:---:|:---:|:---:|
| 1 | A | **B** | A |
| 2 | **B** | **D** | C |
| 3 | C | A | **B** |
| 4 | **D** | C | **D** |
| 5 | E | E | **F** |

For Model A, the first relevant item appears at position 2.

Therefore:

$$
\mathrm{RR@5}(u) = \frac{1}{2} = 0.5
$$

Similarly, we can calculate Reciprocal Rank for all three models.

| Model | Rank of the First Relevant Item | RR@5 |
|---|---:|---:|
| Model A | 2 | 0.500 |
| Model B | 1 | 1.000 |
| Model C | 3 | 0.333 |

Now, suppose we evaluate a model on four users.

| User | Rank of the First Relevant Item | RR@5 |
|---|---:|---:|
| User 1 | 2 | 0.500 |
| User 2 | 1 | 1.000 |
| User 3 | Not found | 0.000 |
| User 4 | 3 | 0.333 |

The MRR@5 is:

$$
\mathrm{MRR@5} =
\frac{\frac{1}{2}+1+0+\frac{1}{3}}{4}
\approx 0.458
$$

**Discussion**

MRR has a value between 0 and 1.

A higher MRR means that the first relevant item tends to appear earlier in the recommendation list.

Unlike Precision and Recall, MRR considers ranking positions. However, it only considers the first relevant item and ignores all other relevant items.

Therefore, MRR is especially useful when users only need to find one relevant item.

### Mean Average Precision (MAP@K)

MRR considers the position of the first relevant item. However, a user may be interested in more than one item.

In this case, we need a metric that considers the positions of all relevant items in the recommendation list.

Mean Average Precision (MAP) is one such metric.

It answers the following question:

> How well does the model place relevant items near the top of the recommendation list?

**Mathematical Definition**

Before introducing MAP, we need to understand Average Precision (AP).

Average Precision calculates Precision at each position where a relevant item appears and combines these values into a single score.

$$
\mathrm{AP@K}(u) =
\frac{
\sum_{j=1}^{K}
\mathrm{Precision@j}(u)
\times \mathrm{rel}_u(i_{u,j})
}{
\min(|G_u|, K)
}
$$

Where:

- \(j\): A position in the recommendation list.
- \(i_{u,j}\): The recommended item at position \(j\) for user \(u\).
- \(\mathrm{Precision@j}(u)\): Precision calculated using the first \(j\) recommended items.
- \(\mathrm{rel}_u(i_{u,j})\): The binary relevance of the item at position \(j\).
- \(|G_u|\): The total number of ground-truth relevant items.
- \(K\): The number of recommended items.

Only relevant items contribute to the numerator.

The denominator is the maximum number of relevant items that can appear in the top-K list.

Different implementations may use different normalization factors for AP@K. Some use \(|G_u|\), while others use \(\min(|G_u|,K)\). In this article, we use the second definition, which is also used by RecBole [5].

We assume that the user has at least one ground-truth relevant item.

Mean Average Precision is the average AP across all evaluated users.

$$
\mathrm{MAP@K} =
\frac{1}{|U_{\mathrm{eval}}|}
\sum_{u \in U_{\mathrm{eval}}}
\mathrm{AP@K}(u)
$$

**Example**

Let us calculate AP@5 for Model A.

The ground-truth relevant items are:

$$
G_u = \{B, D, F\}
$$

The recommendation list is:

$$
R_u^5 = [A, B, C, D, E]
$$

| Rank | Item | Relevance | Precision@j | Contribution |
|---:|:---:|---:|---:|---:|
| 1 | A | 0 | 0/1 | 0 |
| 2 | B | 1 | 1/2 | 0.500 |
| 3 | C | 0 | 1/3 | 0 |
| 4 | D | 1 | 2/4 | 0.500 |
| 5 | E | 0 | 2/5 | 0 |

Only the items at positions 2 and 4 are relevant.

Therefore:

$$
\mathrm{AP@5}(u) =
\frac{\frac{1}{2}+\frac{2}{4}}{3}
\approx 0.333
$$

For Model B, the relevant items appear at positions 1 and 2.

$$
\mathrm{AP@5}(u) =
\frac{\frac{1}{1}+\frac{2}{2}}{3}
\approx 0.667
$$

For Model C, the relevant items appear at positions 3, 4, and 5.

$$
\mathrm{AP@5}(u) =
\frac{\frac{1}{3}+\frac{2}{4}+\frac{3}{5}}{3}
\approx 0.478
$$

| Model | AP@5 |
|---|---:|
| Model A | 0.333 |
| Model B | 0.667 |
| Model C | 0.478 |

**Discussion**

MAP has a value between 0 and 1.

MAP rewards the model for finding relevant items and placing them earlier in recommendation lists. A higher MAP reflects better performance in terms of both factors combined.

Unlike MRR, MAP considers all relevant items within the top-K list.

In our example, Model C recommends more relevant items than Model B. However, Model B has a higher AP because its relevant items appear earlier.

This shows that both the number and the positions of relevant items are important.

### Normalized Discounted Cumulative Gain (NDCG@K)

Unlike the previous ranking metrics, Normalized Discounted Cumulative Gain (NDCG) can work with both binary relevance and graded relevance. It is based on gain-based evaluation methods from information retrieval [2].

NDCG evaluates ranking quality by giving more importance to relevant items that appear near the top of the recommendation list.

It answers the following question:

> How good is the current recommendation list compared to the best possible recommendation list?

To understand NDCG, we need to introduce three concepts: CG, DCG, and IDCG.

#### Cumulative Gain (CG)

Cumulative Gain measures the total relevance of the recommended items.

**Mathematical Definition**

$$
\mathrm{CG@K}(u) =
\sum_{j=1}^{K}\mathrm{rel}_u(i_{u,j})
$$

**Example**

In our running example, we use binary relevance.

| Rank | Model A | Model B | Model C |
|---:|---:|---:|---:|
| 1 | 0 | 1 | 0 |
| 2 | 1 | 1 | 0 |
| 3 | 0 | 0 | 1 |
| 4 | 1 | 0 | 1 |
| 5 | 0 | 0 | 1 |
| **CG@5** | **2** | **2** | **3** |

For Model A:

$$
\mathrm{CG@5}(u) = 0+1+0+1+0 = 2
$$

However, CG does not consider ranking positions.

Model A and Model B have the same CG, even though Model B places relevant items earlier.

To solve this problem, we introduce Discounted Cumulative Gain.

#### Discounted Cumulative Gain (DCG)

Users are more likely to see items near the top of a recommendation list.

Therefore, relevant items at earlier positions should contribute more to the final score.

DCG reduces the contribution of items as their ranking positions increase.

**Mathematical Definition**

$$
\mathrm{DCG@K}(u) =
\sum_{j=1}^{K}
\frac{\mathrm{rel}_u(i_{u,j})}{\log_2(j+1)}
$$

The denominator \(\log_2(j+1)\) is used to reduce the contribution of items at later positions.

We add 1 to the rank so that the discount factor at rank 1 is equal to 1 and the denominator is not zero.

The formula above uses linear gain. Another common version of DCG uses exponential gain to give more weight to highly relevant items:

$$
\mathrm{DCG@K}(u) =
\sum_{j=1}^{K}
\frac{2^{\mathrm{rel}_u(i_{u,j})}-1}{\log_2(j+1)}
$$

Both versions give the same results for binary relevance. In this article, we use linear gain. The same gain function must be used for both DCG and IDCG.

| Rank | Discount Factor |
|---:|---:|
| 1 | 1.000 |
| 2 | 0.631 |
| 3 | 0.500 |
| 4 | 0.431 |
| 5 | 0.387 |

As the ranking position increases, the discount factor decreases.

**Example**

For Model A:

$$
\mathrm{DCG@5}(u) =
\frac{1}{\log_2(3)}
+
\frac{1}{\log_2(5)}
\approx 1.062
$$

For Model B:

$$
\mathrm{DCG@5}(u) =
\frac{1}{\log_2(2)}
+
\frac{1}{\log_2(3)}
\approx 1.631
$$

For Model C:

$$
\mathrm{DCG@5}(u) =
\frac{1}{\log_2(4)}
+
\frac{1}{\log_2(5)}
+
\frac{1}{\log_2(6)}
\approx 1.318
$$

| Model | DCG@5 |
|---|---:|
| Model A | 1.062 |
| Model B | 1.631 |
| Model C | 1.318 |

Model B has the highest DCG because its relevant items appear at the first two positions.

However, the maximum possible DCG depends on the number and relevance scores of the ground-truth relevant items.

To normalize DCG, we need to calculate the best possible DCG.

#### Ideal Discounted Cumulative Gain (IDCG)

Ideal Discounted Cumulative Gain (IDCG) is the maximum possible DCG for a user.

We calculate IDCG by placing the most relevant items at the top of the recommendation list.

In our running example, there are three ground-truth relevant items:

$$
G_u = \{B,D,F\}
$$

Therefore, one ideal recommendation list is:

$$
R_{\mathrm{ideal}}^5 = [B,D,F,A,C]
$$

| Rank | Item | Relevance |
|---:|:---:|---:|
| 1 | B | 1 |
| 2 | D | 1 |
| 3 | F | 1 |
| 4 | A | 0 |
| 5 | C | 0 |

**Mathematical Definition**

For graded relevance, we first sort all eligible candidate items by their ground-truth relevance scores in descending order. We then take the first K items to form the ideal ranking.

The general formula for IDCG is:

$$
\mathrm{IDCG@K}(u) =
\sum_{j=1}^{K}
\frac{\mathrm{rel}_u(i^*_{u,j})}{\log_2(j+1)}
$$

Where:

- \(i^*_{u,j}\): The item at position \(j\) in the ideal recommendation list.

For binary relevance, the formula becomes:

$$
\mathrm{IDCG@K}(u) =
\sum_{j=1}^{\min(|G_u|,K)}
\frac{1}{\log_2(j+1)}
$$

**Example**

$$
\mathrm{IDCG@5}(u) =
\frac{1}{\log_2(2)}
+
\frac{1}{\log_2(3)}
+
\frac{1}{\log_2(4)}
$$

$$
\mathrm{IDCG@5}(u) \approx 2.131
$$

Note that IDCG is calculated using the ground-truth relevance, not only the relevant items found by the model.

#### Normalized Discounted Cumulative Gain (NDCG)

Finally, we can calculate NDCG by dividing DCG by IDCG.

**Mathematical Definition**

$$
\mathrm{NDCG@K}(u) =
\frac{\mathrm{DCG@K}(u)}
{\mathrm{IDCG@K}(u)}
$$

If IDCG is zero, we define NDCG as zero in this article.

**Example**

For Model A:

$$
\mathrm{NDCG@5}(u) \approx
\frac{1.062}{2.131}
\approx 0.498
$$

For Model B:

$$
\mathrm{NDCG@5}(u) \approx
\frac{1.631}{2.131}
\approx 0.765
$$

For Model C:

$$
\mathrm{NDCG@5}(u) \approx
\frac{1.318}{2.131}
\approx 0.618
$$

| Model | DCG@5 | IDCG@5 | NDCG@5 |
|---|---:|---:|---:|
| Model A | 1.062 | 2.131 | 0.498 |
| Model B | 1.631 | 2.131 | 0.765 |
| Model C | 1.318 | 2.131 | 0.618 |

To evaluate a model on multiple users, we calculate the average NDCG across all evaluated users.

$$
\mathrm{NDCG@K} =
\frac{1}{|U_{\mathrm{eval}}|}
\sum_{u \in U_{\mathrm{eval}}}
\mathrm{NDCG@K}(u)
$$

**Discussion**

NDCG has a value between 0 and 1 when relevance scores are non-negative and IDCG is calculated using the same gain and discount functions as DCG.

An NDCG of 1 means that the recommendation list achieves the best possible ranking score.

Unlike MRR, NDCG considers all relevant items within the top-K list.

Unlike MAP, NDCG can also use different levels of relevance.

Therefore, NDCG is a useful metric when both ranking positions and relevance scores are important.

## Comparing Evaluation Metrics

So far, we have learned several evaluation metrics for recommender systems. Each metric measures a different aspect of recommendation quality.

In this section, we will compare these metrics using our running example.

### Comparison Table

Recall that the ground-truth relevant items are:

$$
G_u = \{B,D,F\}
$$

The three models generate the following recommendation lists:

| Rank | Model A | Model B | Model C |
|---:|:---:|:---:|:---:|
| 1 | A | **B** | A |
| 2 | **B** | **D** | C |
| 3 | C | A | **B** |
| 4 | **D** | C | **D** |
| 5 | E | E | **F** |

Based on our previous calculations, we obtain the following results:

| Metric | Model A | Model B | Model C |
|---|---:|---:|---:|
| Precision@5 | 0.400 | 0.400 | **0.600** |
| Recall@5 | 0.667 | 0.667 | **1.000** |
| F1-score@5 | 0.500 | 0.500 | **0.750** |
| Hit@5 | 1.000 | 1.000 | 1.000 |
| RR@5 | 0.500 | **1.000** | 0.333 |
| AP@5 | 0.333 | **0.667** | 0.478 |
| NDCG@5 | 0.498 | **0.765** | 0.618 |

Since this example contains only one user, we report Hit, RR, and AP instead of HR, MRR, and MAP.

From the table, we can observe that Model C performs better in terms of Precision, Recall, and F1-score.

However, Model B achieves better results in terms of RR, AP, and NDCG.

This shows that a model can perform better on one metric but less well on another.

### The Importance of Ranking Positions

Model A and Model B recommend the same relevant items. Therefore, they have the same Precision, Recall, F1-score, and Hit.

However, Model B places these items near the top of the recommendation list.

As a result, Model B achieves higher RR, AP, and NDCG scores.

We can divide the ranking metrics discussed in this article into two groups:

| Metric | Considers Ranking Positions |
|---|:---:|
| Precision | No |
| Recall | No |
| F1-score | No |
| Hit Rate | No |
| MRR | Yes |
| MAP | Yes |
| NDCG | Yes |

In practice, users may not check every item in a recommendation list. They often pay more attention to items near the top.

Therefore, ranking positions are important when evaluating recommender systems.

### The Impact of K

The value of K determines how many recommended items we consider during evaluation.

Different values of K may lead to different evaluation results.

Let us consider the recommendation list from Model A:

$$
R_u^5 = [A,B,C,D,E]
$$

| K | Number of Relevant Items | Precision@K | Recall@K |
|---:|---:|---:|---:|
| 1 | 0 | 0.000 | 0.000 |
| 2 | 1 | 0.500 | 0.333 |
| 3 | 1 | 0.333 | 0.333 |
| 4 | 2 | 0.500 | 0.667 |
| 5 | 2 | 0.400 | 0.667 |

From this example, we can observe two important properties:

- Recall never decreases as K increases when we use the same ranked list.
- Precision may increase, decrease, or stay the same as K increases.

A small K focuses on the items at the top of the recommendation list, while a larger K allows us to consider more items.

Therefore, we should choose K based on the application and the number of items shown to users.

In research papers, it is common to report evaluation results at multiple values of K, such as 5, 10, and 20.

## Evaluation in Sequential Recommendation

In sequential recommendation, the order of user interactions is important.

Instead of learning user preferences without considering the interaction order, sequential recommendation models use past interactions to predict future interactions.

### Next-Item Prediction

Next-item prediction is a common task in sequential recommendation [3].

Given a sequence of items that a user has interacted with, the goal is to predict the next item.

For example, suppose a user has interacted with the following items:

$$
[A,C,E,D]
$$

During evaluation, we use the first three items as the input sequence:

$$
[A,C,E]
$$

The next item, D, is used as the ground truth.

Suppose the model generates the following recommendation list:

$$
R_u^5 = [B,F,D,G,H]
$$

Since item D appears at position 3, the model successfully recommends the ground-truth item.

However, the position of item D also affects ranking metrics such as MRR and NDCG. In this example, the individual scores are RR@5 = 1/3 and NDCG@5 = 1/2.

### Relationships Between Metrics

In single-target evaluation, each evaluation example has exactly one ground-truth relevant item.

In this section, we assume binary relevance. We compare metrics using the same evaluation examples, candidate items, and values of K. If a user has multiple evaluation examples, we calculate the individual scores for each example before averaging them.

Therefore:

$$
|G_u| = 1
$$

This creates some interesting relationships between evaluation metrics.

**Hit Rate and Recall**

Since there is only one relevant item, Recall can only be either 0 or 1.

If the model recommends the ground-truth item, both Hit and Recall are equal to 1. Otherwise, both are equal to 0.

Therefore, when we calculate their average across the same evaluation examples:

$$
\mathrm{HR@K} = \mathrm{Recall@K}
$$

**MAP and MRR**

When there is only one relevant item, Average Precision becomes the Precision at the position of that item.

Suppose the ground-truth item appears at position \(p\) within the top-K list.

$$
\mathrm{AP@K}(u) = \frac{1}{p}
$$

Similarly:

$$
\mathrm{RR@K}(u) = \frac{1}{p}
$$

If the relevant item does not appear in the top-K list, both scores are zero.

Therefore:

$$
\mathrm{MAP@K} = \mathrm{MRR@K}
$$

**NDCG in Single-Target Evaluation**

Since there is only one relevant item, the ideal ranking places that item at the first position.

Therefore:

$$
\mathrm{IDCG@K}(u) = 1
$$

If the relevant item appears at position \(p\) within the top-K list:

$$
\mathrm{NDCG@K}(u) =
\frac{1}{\log_2(p+1)}
$$

Otherwise, NDCG is zero.

The following table shows how different metrics change depending on the position of the ground-truth item.

| Relevant Position | Hit@5 | Recall@5 | RR@5 | AP@5 | NDCG@5 |
|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 1 | 1.000 | 1.000 | 1.000 |
| 2 | 1 | 1 | 0.500 | 0.500 | 0.631 |
| 3 | 1 | 1 | 0.333 | 0.333 | 0.500 |
| 4 | 1 | 1 | 0.250 | 0.250 | 0.431 |
| 5 | 1 | 1 | 0.200 | 0.200 | 0.387 |
| Not found | 0 | 0 | 0.000 | 0.000 | 0.000 |

These relationships help explain why sequential recommendation papers often report HR@K and NDCG@K together.

Hit Rate measures whether the model finds the ground-truth item, while NDCG also considers its ranking position.

Note that these relationships do not necessarily hold when there are multiple ground-truth relevant items.

## Practical Considerations

Understanding evaluation metrics is important. However, we also need to understand how these metrics are calculated in practice.

Even when two models use the same evaluation metric, their results may not be directly comparable.

### Data Splitting

A dataset is usually divided into three parts:

- **Training set:** Used to train the model.
- **Validation set:** Used to select the best model and tune hyperparameters.
- **Test set:** Used to evaluate the final model.

There are different ways to split a dataset, such as random splitting and temporal splitting.

Random splitting divides interactions into different sets at random.

Temporal splitting divides interactions based on their timestamps.

In sequential recommendation, temporal information is especially important. We should avoid using future information when predicting past interactions. For example, a temporal split should not allow test interactions to leak into training data.

### Full Ranking and Sampled Ranking

Another important factor is the number of candidate items used during evaluation.

In full ranking, the model ranks all eligible candidate items.

In sampled ranking, the model ranks a smaller set of items, which usually includes the ground-truth items and some sampled negative items [6]. In implicit feedback data, these negative items are often unobserved items, not items that the user has explicitly disliked.

For example, consider a dataset with 10,000 eligible candidate items.

| Evaluation Method | Number of Candidate Items |
|---|---:|
| Full Ranking | 10,000 |
| Sampled Ranking | 100 |

Both methods may use HR@10 and NDCG@10. However, the ranking problems are different.

Therefore, the results from these two evaluation methods should not be directly compared. Sampled ranking can even change the relative order of models compared with full ranking [4].

### Averaging Across Users

Most ranking metrics are first calculated for individual users or evaluation examples.

When each evaluated user has one recommendation list, macro averaging calculates the metric for each user and then takes the average across all evaluated users. Each user has the same weight.

For example, we can calculate the average Recall@K as:

$$
\mathrm{Recall@K} =
\frac{1}{|U_{\mathrm{eval}}|}
\sum_{u \in U_{\mathrm{eval}}}
\mathrm{Recall@K}(u)
$$

Precision@K and F1-score@K can also be averaged across users in the same way. For macro F1-score, we first calculate F1-score for each user and then take the average. This is not necessarily the same as calculating F1-score from macro Precision and macro Recall.

Another approach is micro averaging, which combines individual counts before calculating the final metric.

For example, micro Recall@K is calculated as:

$$
\mathrm{Recall}_{\mathrm{micro}}\mathrm{@K} =
\frac{
\sum_{u \in U_{\mathrm{eval}}} |R_u^K \cap G_u|
}{
\sum_{u \in U_{\mathrm{eval}}} |G_u|
}
$$

Macro Recall gives each user the same weight, while micro Recall gives more weight to users with more ground-truth relevant items.

These two approaches may produce different results, especially when users have different numbers of relevant items.

In sequential recommendation, one user may have multiple evaluation examples. Averaging across all examples gives each example the same weight, while averaging within each user first and then across users gives each user the same weight. We should report which approach we use.

### Fair Comparison

When comparing recommendation models, we should check whether they use the same:

- Dataset and data preprocessing.
- Training, validation, and test sets.
- Definition of relevant items.
- Evaluation protocol.
- Candidate item selection.
- Metric definitions.
- Values of K.

We should also report how we handle users without relevant items, how we handle tied prediction scores, whether previously interacted items can appear in the recommendation list, and how scores are averaged.

Without consistent evaluation settings, a higher metric value does not necessarily mean that a model is better.

## Conclusion

In this article, we have explored some common evaluation metrics in recommender systems.

Rating prediction metrics, such as MAE, MSE, and RMSE, measure the difference between actual ratings and predicted ratings.

Ranking metrics evaluate the quality of recommendation lists.

Precision, Recall, F1-score, and Hit Rate focus on whether relevant items are recommended.

MRR, MAP, and NDCG also consider where relevant items appear in the recommendation list.

The following table summarizes the main purpose of each metric.

| Metric | Main Purpose |
|---|---|
| MAE | Measure average absolute prediction error |
| MSE | Measure average squared prediction error |
| RMSE | Measure the square root of average squared prediction error in the original rating unit |
| Precision@K | Measure the proportion of recommended items that are relevant |
| Recall@K | Measure the proportion of relevant items that are recommended |
| F1-score@K | Balance Precision and Recall |
| HR@K | Measure the proportion of evaluated users who receive at least one relevant item |
| MRR@K | Evaluate the position of the first relevant item |
| MAP@K | Evaluate Precision at the positions of relevant items |
| NDCG@K | Evaluate ranking quality using relevance scores and ranking positions |

There is no single evaluation metric that is suitable for every recommendation task.

The choice of evaluation metrics depends on the problem, the available data, and the goal of the recommender system.

Finally, we should remember that evaluation metrics are only meaningful when we understand both their mathematical definitions and the evaluation settings.

A good evaluation does not simply answer the question of which model has the highest score. It should also help us understand why a model performs better and whether it is suitable for the problem we want to solve.

## References

1. Shani, G., & Gunawardana, A. (2011). [Evaluating Recommendation Systems](https://doi.org/10.1007/978-0-387-85820-3_8). Recommender Systems Handbook, Springer.

2. Järvelin, K., & Kekäläinen, J. (2002). [Cumulated Gain-Based Evaluation of IR Techniques](https://doi.org/10.1145/582415.582418). ACM Transactions on Information Systems, 20(4), 422–446.

3. Kang, W. C., & McAuley, J. (2018). [Self-Attentive Sequential Recommendation](https://arxiv.org/abs/1808.09781). IEEE International Conference on Data Mining (ICDM).

4. Krichene, W., & Rendle, S. (2020). [On Sampled Metrics for Item Recommendation](https://research.google/pubs/on-sampled-metrics-for-item-recommendation/). ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD).

5. RecBole. [Evaluation Settings](https://recbole.io/docs/user_guide/config/evaluation_settings.html).
