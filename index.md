---
layout: page
title: Home
---

<div class="home">
  <h1>Welcome to My Blog</h1>
  <p>A minimal, privacy-focused static blog powered by Eleventy</p>
</div>

<h2>Recent Posts</h2>

<ul class="post-list">
  {% for post in collections.posts | reverse | slice: 0, 5 %}
    <li class="post-list-item">
      <h3 class="post-list-title">
        <a href="{{ post.url }}">{{ post.data.title }}</a>
      </h3>
      <div class="post-list-meta">
        <time datetime="{{ post.date | date: '%Y-%m-%d' }}">
          {{ post.date | readableDate }}
        </time>
        {% if post.data.tags %}
          <span class="post-tags">
            {% for tag in post.data.tags %}
              <span class="tag">{{ tag }}</span>
            {% endfor %}
          </span>
        {% endif %}
      </div>
    </li>
  {% endfor %}
</ul>
